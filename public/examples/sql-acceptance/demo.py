"""Synthetic SQL result checks. Python stdlib only; no model or external database."""

import argparse
import json
import sqlite3


FILTER = """
WHERE o.status = 'paid' AND o.currency = 'USD'
  AND o.paid_at >= '2026-09-01T00:00:00Z'
  AND o.paid_at < '2026-10-01T00:00:00Z'
"""
QUERIES = {
    "duplicate_join": """
        SELECT COALESCE(SUM(o.total_cents), 0)
        FROM orders o JOIN order_items i ON i.order_id = o.id
    """ + FILTER,
    "distinct_amount": """
        SELECT COALESCE(SUM(DISTINCT o.total_cents), 0)
        FROM orders o JOIN order_items i ON i.order_id = o.id
    """ + FILTER,
    "order_grain": """
        SELECT COALESCE(SUM(o.total_cents), 0) FROM orders o
    """ + FILTER,
}


def connect_fixture():
    connection = sqlite3.connect(":memory:")
    connection.execute("PRAGMA foreign_keys = ON")
    connection.executescript("""
        CREATE TABLE orders (
            id INTEGER PRIMARY KEY, total_cents INTEGER NOT NULL,
            currency TEXT NOT NULL, status TEXT NOT NULL, paid_at TEXT NOT NULL
        );
        CREATE TABLE order_items (
            id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id)
        );
    """)
    # All timestamps have the same UTC ISO format. No timezone conversion here.
    connection.executemany("INSERT INTO orders VALUES (?, ?, ?, ?, ?)", [
        (1, 10000, "USD", "paid", "2026-09-01T00:00:00Z"),
        (2, 5000, "USD", "paid", "2026-09-15T12:00:00Z"),
        (3, 10000, "USD", "paid", "2026-09-30T23:59:59Z"),
        (4, 9000, "USD", "cancelled", "2026-09-15T12:00:00Z"),
        (5, 1000, "USD", "paid", "2026-10-01T00:00:00Z"),
        (6, 2000, "USD", "paid", "2026-08-31T23:59:59Z"),
        (7, 7000, "EUR", "paid", "2026-09-15T12:00:00Z"),
    ])
    connection.executemany("INSERT INTO order_items VALUES (?, ?)", [
        (1, 1), (2, 1), (3, 2), (4, 3), (5, 4), (6, 5), (7, 6), (8, 7),
    ])
    return connection


def run_demo():
    connection = connect_fixture()
    try:
        # Independent expected result from the agreed fixture: orders 1, 2, 3.
        expected = 25000
        results = []
        for name, query in QUERIES.items():
            actual = connection.execute(query).fetchone()[0]
            results.append({
                "case": name, "actual_cents": actual,
                "expected_cents": expected, "matches_expected": actual == expected,
            })
        return {
            "synthetic": True,
            "metric": "Paid order value in USD, September 2026 UTC, one row per order",
            "results": results,
        }
    finally:
        connection.close()


def run_snapshot_check():
    """Compare the same authored queries with independently specified totals."""
    snapshots = []
    # In the simple snapshot each order has one item and a distinct amount.
    # The expected totals are fixture decisions, not the output of a reference SQL.
    for name, expected in (("simple", 23000), ("join_and_equal_amounts", 25000)):
        connection = connect_fixture()
        try:
            if name == "simple":
                connection.execute("DELETE FROM order_items WHERE id = 2")
                connection.execute("UPDATE orders SET total_cents = 8000 WHERE id = 3")
            results = []
            for query_name, query in QUERIES.items():
                actual = connection.execute(query).fetchone()[0]
                results.append({
                    "query": query_name, "actual_cents": actual,
                    "matches_expected": actual == expected,
                })
            snapshots.append({
                "snapshot": name, "expected_order_ids": [1, 2, 3],
                "expected_cents": expected, "results": results,
            })
        finally:
            connection.close()
    return {
        "synthetic": True,
        "metric": "Paid order value in USD, September 2026 UTC, one row per order",
        "snapshots": snapshots,
        "query_checks": [{
            "query": query_name,
            "passed_snapshots": sum(
                next(r["matches_expected"] for r in s["results"] if r["query"] == query_name)
                for s in snapshots
            ),
            "total_snapshots": len(snapshots),
        } for query_name in QUERIES],
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshots", action="store_true",
                        help="demonstrate accidental agreement on a simple snapshot")
    args = parser.parse_args()
    print(json.dumps(run_snapshot_check() if args.snapshots else run_demo(), indent=2))
