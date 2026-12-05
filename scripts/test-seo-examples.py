import importlib.util
import json
from pathlib import Path
import unittest
from datetime import date
ROOT=Path(__file__).resolve().parents[1]
def module(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod);return mod
rag=module('rag','public/examples/rag-evaluation/evaluate.py')
cost=module('cost','public/examples/rag-cost/calculate.py')
weekly=module('weekly','scripts/seo-weekly-report.py')
sql=module('sql','public/examples/sql-acceptance/demo.py')
records=module('records','public/examples/record-acceptance/evaluate.py')

class RecordAcceptanceTests(unittest.TestCase):
 def setUp(self):
  self.base=ROOT/'public/examples/record-acceptance'
  self.cases=json.loads((self.base/'cases.json').read_text())
  self.rows=json.loads((self.base/'passing-candidates.json').read_text())
 def test_reports_reproduce_and_semantic_errors_survive_types(self):
  for kind in ('passing','failing'):
   rows=json.loads((self.base/f'{kind}-candidates.json').read_text())
   report=records.evaluate(self.cases,rows)
   self.assertEqual(report,json.loads((self.base/f'{kind}-report.json').read_text()))
   self.assertEqual(report['schema_valid_cases'],3)
   self.assertEqual(report['passed_cases'],3 if kind=='passing' else 1)
  fields={r['id']:[f['field'] for f in r['field_mismatches']] for r in report['results']}
  self.assertEqual(fields,{'pack-quantity':['quantity'],'catalog-variant':['sku'],'ordinary-row':[]})
 def test_unit_and_source_mismatches_are_not_hidden_by_correct_quantity(self):
  self.rows[0]['unit']='box'
  self.rows[1]['source_line_id']='line-1'
  report=records.evaluate(self.cases,self.rows)
  self.assertEqual(report['schema_valid_cases'],3)
  self.assertEqual(report['passed_cases'],1)
  self.assertEqual(report['results'][0]['field_mismatches'][0]['field'],'unit')
  self.assertEqual(report['results'][1]['field_mismatches'][0]['field'],'source_line_id')
 def test_incomplete_duplicate_and_extra_exports_are_rejected(self):
  for rows in (self.rows[:-1],self.rows+[self.rows[0]],self.rows+[dict(self.rows[0],id='extra')]):
   with self.assertRaises(ValueError):records.evaluate(self.cases,rows)
 def test_invalid_candidate_values_fail_instead_of_matching(self):
  for value in (True,0,-1,24.0,'24',None):
   with self.subTest(value=value):
    self.rows[0]['quantity']=value
    report=records.evaluate(self.cases,self.rows)
    self.assertFalse(report['results'][0]['schema_valid'])
    self.assertFalse(report['passed'])
 def test_bad_oracle_is_invalid_not_a_candidate_failure(self):
  self.cases[0]['expected']['quantity']=True
  with self.assertRaises(ValueError):records.evaluate(self.cases,self.rows)

class SqlAcceptanceTests(unittest.TestCase):
 def setUp(self):
  self.db=sql.connect_fixture()
  self.addCleanup(self.db.close)
 def total(self,query='order_grain'):
  return self.db.execute(sql.QUERIES[query]).fetchone()[0]
 def test_recorded_result_and_intentional_failures(self):
  saved=json.loads((ROOT/'public/examples/sql-acceptance/result.json').read_text())
  self.assertEqual(sql.run_demo(),saved)
  self.assertEqual([self.total(name) for name in sql.QUERIES],[35000,15000,25000])
 def test_another_line_item_changes_wrong_total_only(self):
  self.db.execute('INSERT INTO order_items VALUES (9, 1)')
  self.assertEqual(self.total(),25000)
  self.assertEqual(self.total('duplicate_join'),45000)
 def test_single_snapshot_agreement_does_not_accept_flawed_queries(self):
  report=sql.run_snapshot_check()
  saved=json.loads((ROOT/'public/examples/sql-acceptance/snapshot-result.json').read_text())
  self.assertEqual(report,saved)
  self.assertEqual([r['actual_cents'] for r in report['snapshots'][0]['results']],[23000]*3)
  self.assertEqual([r['actual_cents'] for r in report['snapshots'][1]['results']],[35000,15000,25000])
  self.assertEqual([q['passed_snapshots'] for q in report['query_checks']],[1,1,2])
  # Each run starts with isolated data; generating the simple snapshot cannot
  # mutate the original example or a subsequent execution.
  self.assertEqual(sql.run_demo()['results'][-1]['actual_cents'],25000)
  self.assertEqual(sql.run_snapshot_check(),report)
 def test_equal_amount_orders_are_not_duplicates(self):
  self.db.execute("INSERT INTO orders VALUES (8, 10000, 'USD', 'paid', '2026-09-20T00:00:00Z')")
  self.db.execute('INSERT INTO order_items VALUES (9, 8)')
  self.assertEqual(self.total(),35000)
  self.assertEqual(self.total('distinct_amount'),15000)
 def test_period_status_and_currency_exclusions(self):
  for order_id in (4,5,6,7):
   with self.subTest(order_id=order_id):
    self.db.execute('UPDATE orders SET total_cents = 999999 WHERE id = ?', (order_id,))
    self.assertEqual(self.total(),25000)
 def test_lower_boundary_included_and_empty_total_defined(self):
  self.db.execute("UPDATE orders SET status = 'cancelled' WHERE id IN (2,3)")
  self.assertEqual(self.total(),10000)
  self.db.execute("UPDATE orders SET status = 'cancelled' WHERE id = 1")
  self.assertEqual(self.total(),0)

class RegressionTests(unittest.TestCase):
 def setUp(self):
  self.cases=json.loads((ROOT/'public/examples/rag-evaluation/cases.json').read_text())
  self.results=json.loads((ROOT/'public/examples/rag-evaluation/passing-results.json').read_text())
 def test_fixture_reports_reproduce(self):
  for kind in ('passing','failing','citation-only'):
   inputs=json.loads((ROOT/f'public/examples/rag-evaluation/{kind}-results.json').read_text())
   saved=json.loads((ROOT/f'public/examples/rag-evaluation/{kind}-report.json').read_text())
   self.assertEqual(rag.evaluate(self.cases,inputs),saved)
 def test_missing_and_duplicate_cases_rejected(self):
  for rows in (self.results[:-1],self.results+[self.results[0]]):
   with self.assertRaises(ValueError): rag.evaluate(self.cases,rows)
 def test_leak_beyond_k_is_failure(self):
  self.results[0]['retrieved_ids']+=['shipping','forbidden']
  self.assertFalse(rag.evaluate(self.cases,self.results,k=1)['results'][0]['checks']['access_boundary'])
 def test_unknown_citation_and_false_boolean_rejected(self):
  self.results[0]['citation_ids']=['shipping']
  self.assertFalse(rag.evaluate(self.cases,self.results)['passed'])
  self.results[0]['abstained']='false'
  with self.assertRaises(ValueError): rag.evaluate(self.cases,self.results)
 def test_zero_answerable_cases(self):
  self.assertIsNone(rag.evaluate([self.cases[3]],[self.results[3]])['mean_recall_at_k'])
 def test_full_recall_does_not_hide_stale_or_missing_citations(self):
  inputs=json.loads((ROOT/'public/examples/rag-evaluation/citation-only-results.json').read_text())
  report=rag.evaluate(self.cases,inputs)
  self.assertEqual(report['mean_recall_at_k'],1)
  self.assertEqual(report['access_failure_cases'],0)
  self.assertEqual(report['passed_cases'],4)
  rows={row['id']:row for row in report['results']}
  self.assertEqual(rows['policy-version']['missing_citation_ids'],['refund-v2'])
  self.assertEqual(rows['policy-version']['unexpected_citation_ids'],['refund-v1'])
  self.assertEqual(rows['two-sources']['missing_citation_ids'],['refund-v2'])
  self.assertFalse(rows['two-sources']['checks']['expected_citation_ids_match'])
 def test_citation_order_is_irrelevant_and_extra_citation_fails(self):
  self.results[1]['citation_ids'].reverse()
  self.assertTrue(rag.evaluate(self.cases,self.results)['passed'])
  self.results[0]['retrieved_ids'].append('shipping')
  self.results[0]['citation_ids'].append('shipping')
  self.assertEqual(rag.evaluate(self.cases,self.results)['results'][0]['unexpected_citation_ids'],['shipping'])
 def test_invalid_citation_oracle_is_rejected(self):
  saved=self.cases[0].pop('expected_citation_ids')
  with self.assertRaises(ValueError):rag.evaluate(self.cases,self.results)
  self.cases[0]['expected_citation_ids']=saved
  for value in (None,[],['forbidden'],['refund-v2','refund-v2']):
   with self.subTest(value=value):
    self.cases[0]['expected_citation_ids']=value
    with self.assertRaises(ValueError):rag.evaluate(self.cases,self.results)
  self.cases[0]['expected_citation_ids']=['refund-v2']
  self.cases[3]['expected_citation_ids']=['compensation']
  with self.assertRaises(ValueError):rag.evaluate(self.cases,self.results)
 def test_budget_and_sensitivity(self):
  inputs=json.loads((ROOT/'public/examples/rag-cost/assumptions.json').read_text())
  self.assertEqual(cost.calculate(inputs),json.loads((ROOT/'public/examples/rag-cost/result.json').read_text()))
  inputs['monthly_queries']=100000
  self.assertEqual(cost.calculate(inputs)['monthly_with_contingency_usd'],1524.60)
  with self.assertRaises(ValueError):cost.calculate([])
  inputs['hourly_usd']=float('nan')
  with self.assertRaises(ValueError):cost.calculate(inputs)
 def test_weighted_position_and_missing(self):
  self.assertIsNone(weekly.aggregate([]))
  self.assertEqual(weekly.aggregate([dict(impressions=1,clicks=0,position=2),dict(impressions=9,clicks=1,position=12)])['position'],11)
 def test_enquiries_date_boundary_privacy_and_deduplication(self):
  row={'id':{'S':'enquiry:test'},'received_at':{'S':'2026-10-23T01:00:00Z'},'source_path':{'S':'/contact?email=private'}}
  result=weekly.count_enquiries([row,row],date(2026,10,22),date(2026,10,22))
  self.assertEqual(result['total'],1)
  self.assertEqual(result['by_form_page'],{'other':1})
  self.assertEqual(result['by_visit_source'],{'unavailable':1})
  self.assertEqual(result['by_lead_status'],{'unreviewed':1})
  self.assertNotIn('private',json.dumps(result))
  self.assertEqual(weekly.count_enquiries([row],date(2026,10,23),date(2026,10,23))['total'],0)
if __name__=='__main__':unittest.main()
