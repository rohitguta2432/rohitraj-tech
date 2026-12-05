# SQL result acceptance: a synthetic join error

Download `demo.py` and run `python3 demo.py`. It uses only Python's standard
library and a fresh in-memory SQLite database. It does not connect to a model,
StellarMIND or a production system. `result.json` is the recorded output.

The agreed metric is paid order value in USD for September 2026 UTC, counting
each order once. The seven invented orders include a cancelled order, another
currency, both period boundaries and two distinct orders with the same amount.
Amounts are integer cents; timestamps share one UTC ISO format. This example
does not model refunds, tax, currency conversion or local calendar rules.

All three SQL statements execute:

| Query | Result in cents | Expected in cents | Accepted? |
| --- | ---: | ---: | --- |
| Sum order totals after joining line items | 35000 | 25000 | No |
| Use SUM(DISTINCT total_cents) after that join | 15000 | 25000 | No |
| Sum at the agreed order grain | 25000 | 25000 | Yes |

The join repeats order 1, which has two line items. DISTINCT removes repeated
amounts, including the valid equal amounts on orders 1 and 3. The correct query
uses orders directly because this metric needs no line-item fields. A different
metric can require a join and a different expected result.

## Why one matching snapshot is insufficient

Run `python3 demo.py --snapshots` and compare with `snapshot-result.json`.
The same three queries run unchanged against two fresh, synthetic snapshots.
In the simple snapshot, order 1 has one line item instead of two, and order 3
is worth 8000 cents instead of 10000. All other rows and metric rules stay the
same. Eligible orders 1, 2 and 3 therefore total 10000 + 5000 + 8000 = 23000.
The second snapshot uses the original seven orders and totals 25000.

| Query | Simple snapshot, expected 23000 | Join/equal-amount snapshot, expected 25000 | Matching snapshots |
| --- | ---: | ---: | ---: |
| Duplicate join | 23000 | 35000 | 1 of 2 |
| DISTINCT amounts | 23000 | 15000 | 1 of 2 |
| Order grain | 23000 | 25000 | 2 of 2 |

Every query matches the first expected total. The second snapshot reveals two
flawed queries without changing the business definition. Expected eligible IDs
and totals are written separately from the candidate SQL; inspect the invented
rows and arithmetic before running it. These outputs were reproduced on
5 December 2026. The command exits normally because rejected examples are
intentional; inspect each query's `passed_snapshots` and per-snapshot results.

For an AI build, retain per-snapshot expected and observed results instead of
accepting the first matching answer. For an FDE pilot, have the operator and
metric owner explain the mismatched total and route the query for repair before
expanding access. Test access controls separately. Two passing snapshots are
still finite examples, not proof of correctness on unseen data or a model score.
The script executes only its bundled statements; it is not a runner for arbitrary
generated SQL. It performs no production query or model call.

When adapting this exercise, have a domain owner approve the metric, eligible
rows, time window, currency and expected output. Include ambiguous questions
that should trigger clarification. Keep acceptance cases separate from prompt
tuning and test more than one database snapshot. Compare result rows and totals,
not just SQL strings or successful execution.

This is a deterministic arithmetic counterexample, not an LLM accuracy benchmark,
a SQL sandbox or evidence of production security. SQLite does not verify
PostgreSQL roles, tenant isolation, function permissions or timeouts. Test those
in your actual staging environment using scoped credentials and approved data.
The script prints expected failures and exits normally; inspect matches_expected
for each case. Repository regression tests run with
`python3 scripts/test-seo-examples.py`.

Guide: https://rohitraj.tech/notes/rag-for-sql
AI engineering: https://rohitraj.tech/services/fractional-ai-engineer
FDE delivery: https://rohitraj.tech/services/forward-deployed-engineer
