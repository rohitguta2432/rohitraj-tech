#!/usr/bin/env python3
"""Compare synthetic order rows with an independently authored acceptance fixture.

Python 3.10+, standard library only. No extraction, model calls or business writes.
Exit 0: fixture matches; 1: candidate fails; 2: invalid fixture or incomplete export.
This is a narrow field contract, not a general JSON Schema validator.
"""
import argparse
import json
import sys
from pathlib import Path

FIELDS = ('sku', 'quantity', 'unit', 'source_line_id')


def index(rows, label):
    if not isinstance(rows, list) or not rows:
        raise ValueError(f'{label}: expected a nonempty list')
    result = {}
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get('id'), str) or not row['id'].strip():
            raise ValueError(f'{label}: each row needs a nonempty string id')
        if row['id'] in result:
            raise ValueError(f'{label}: duplicate id {row["id"]}')
        result[row['id']] = row
    return result


def field_errors(row):
    errors = []
    for field in ('sku', 'unit', 'source_line_id'):
        if not isinstance(row.get(field), str) or not row[field].strip():
            errors.append(f'{field}: expected a nonempty string')
    if type(row.get('quantity')) is not int or row['quantity'] <= 0:
        errors.append('quantity: expected a positive integer')
    if set(row) != {'id', *FIELDS}:
        errors.append('fields: expected exactly id, sku, quantity, unit, source_line_id')
    return errors


def evaluate(cases, candidates):
    expected, actual = index(cases, 'cases'), index(candidates, 'candidates')
    if expected.keys() != actual.keys():
        raise ValueError(f'case ID mismatch: missing={sorted(expected.keys()-actual.keys())}, extra={sorted(actual.keys()-expected.keys())}')
    rows = []
    for key, case in expected.items():
        reference = case.get('expected')
        if not isinstance(case.get('source_text'), str) or not case['source_text'].strip():
            raise ValueError(f'{key}: missing approved source text')
        if not isinstance(reference, dict) or field_errors({'id': key, **reference}):
            raise ValueError(f'{key}: invalid expected record')
        if set(reference) != set(FIELDS):
            raise ValueError(f'{key}: unexpected reference fields')
        row = actual[key]
        errors = field_errors(row)
        differences = [] if errors else [
            {'field': field, 'expected': reference[field], 'observed': row[field]}
            for field in FIELDS if reference[field] != row[field]
        ]
        rows.append({'id': key, 'schema_valid': not errors, 'schema_errors': errors,
                     'field_mismatches': differences, 'passed': not errors and not differences})
    return {'cases': len(rows), 'schema_valid_cases': sum(r['schema_valid'] for r in rows),
            'passed_cases': sum(r['passed'] for r in rows),
            'passed': all(r['passed'] for r in rows), 'results': rows}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cases', type=Path)
    parser.add_argument('candidates', type=Path)
    args = parser.parse_args()
    try:
        report = evaluate(json.loads(args.cases.read_text()), json.loads(args.candidates.read_text()))
    except (ValueError, OSError) as exc:
        print(f'Invalid input: {exc}', file=sys.stderr)
        return 2
    print(json.dumps(report, indent=2))
    return 0 if report['passed'] else 1


if __name__ == '__main__':
    sys.exit(main())
