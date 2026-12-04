# Structured records: valid fields can still be wrong

This offline Python example compares three **authored synthetic order rows** with independently authored expected records. It does not extract documents, call a model, connect to an ERP or measure OrderPilot. Both candidate exports were written for this demonstration; the corrected file is not evidence of improved model accuracy.

Download into one directory:

- [evaluate.py](./evaluate.py)
- [cases.json](./cases.json)
- [failing-candidates.json](./failing-candidates.json)
- [passing-candidates.json](./passing-candidates.json)

Review the script, then use Python 3.10+; no packages or API keys are required:

```bash
python3 evaluate.py cases.json failing-candidates.json
python3 evaluate.py cases.json passing-candidates.json
```

The first command exits 1; the second exits 0. Invalid fixtures or missing, extra or duplicate case IDs exit 2. Candidate field/type errors fail the affected row. The narrow contract requires exactly `id`, `sku`, `quantity`, `unit` and `source_line_id`; quantity is a positive Python integer, excluding booleans. It is not a general JSON Schema implementation and does not support fractional quantities.

## Inspect the result

| Synthetic case | Candidate passes field/type checks | Business mismatch |
|---|---|---|
| Two boxes, 12 pairs per box | Yes | 2 pairs supplied; 24 pairs expected |
| Three cases, 6 filters per case | Yes | FILTER-B-EACH supplied; approved mapping is FILTER-A-EACH |
| Five notebooks | Yes | None |

The failing export passes field/type checks for 3 of 3 rows but matches expected records for only 1 of 3. The corrected export matches 3 of 3. Inspect the [failing report](./failing-report.json) and [passing report](./passing-report.json) for expected and observed values. These are fixture results, not an extraction benchmark.

[OWASP distinguishes syntactic and semantic validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html). This example applies that distinction to a proposed acceptance check. A positive integer is still wrong when it counts boxes while the receiving system expects individual items.

## Use it in a delivery review

Have the source owner approve the expected SKU, quantity, unit and source-line mapping before seeing generated candidates. Keep the catalog version and conversion decision with the evidence. Do not copy candidate values into the expected record to clear a failure. This exact-match fixture allows one accepted record per case; alternatives, partial quantities and ambiguous sources require a richer contract and a reviewer decision.

For an [AI engineering build](/services/fractional-ai-engineer), request per-field failures alongside format checks and model evaluation. For an [FDE pilot](/services/forward-deployed-engineer), have the operator locate the source, resolve the unit or mapping and review the receiving system's import contract before a staged handoff. A corrected record needs the agreed renewed approval. This script performs no approval or import and cannot verify permission, source authenticity, OCR quality, runtime safety or whether a downstream write occurred.

The separate [OrderPilot case study](/projects/orderpilot) illustrates a review-and-CSV workflow; its repository is private. This fixture is independently authored teaching material, not a test of that application. See the [scope and acceptance guide](/notes/freelance-ai-engineer-project-scope-2026) for the wider delivery agreement.
