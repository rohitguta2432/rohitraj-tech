# Offline RAG regression example

Python 3.10+, standard library. All data is synthetic. These fixtures are manually constructed, not outputs from a model or a retriever.

Run `python3 evaluate.py cases.json failing-results.json --k 3` (expected exit 1), then `python3 evaluate.py cases.json passing-results.json --k 3` (expected exit 0). Also run `python3 evaluate.py cases.json citation-only-results.json --k 3` (expected exit 1). Malformed input exits 2. Reports are included for reproducibility.

Checks: recall@k and reciprocal rank on answerable cases; all retrieved/cited IDs against an independent permission oracle; citations belong to retrieved results; exact expected citation-ID sets; explicit abstention behavior. Every answerable case requires full recall in this tiny demonstration.

Each case now requires `expected_citation_ids`, independently chosen for that question and source snapshot. These must be relevant IDs, nonempty for answerable cases and empty for abstention cases. A missing field is invalid input, not a skipped check. Citation order does not matter. This strict fixture expects one exact set; systems allowing alternative supporting sources need a richer contract, not an oracle copied from the output.

The citation-only export retrieves all expected sources and exposes no forbidden IDs, yet passes only 4 of 6 cases. The policy case retrieves `refund-v2` and `refund-v1` but cites only the obsolete `refund-v1`; the two-source case retrieves both sources but cites only `shipping`. Reports name missing and unexpected citation IDs separately from retrieval/access failures. These are authored examples, not measured model errors.

Does not evaluate answer text, claim support, source content or authority, runtime authorization, latency or cost. An expected source ID does not prove that its text supports a claim or that the answer is correct. Source versions and expected IDs require domain-owner review. A passing export does not prove application security. Use independent integration and answer-quality evaluations before deployment.

Adapt the JSON export to your own system; do not tune on the release holdout. No API key is used.

For delivery scope, see [freelance AI engineering](/services/fractional-ai-engineer). For operator review, rollout and handover, see [forward deployed engineering](/services/forward-deployed-engineer).
