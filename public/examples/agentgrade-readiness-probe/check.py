#!/usr/bin/env python3
"""Reproduce a synthetic static-evidence boundary with a pinned agentgrade scanner."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

COMMIT = "983e9080ac1de43975ca7b25327e93c12c6c66be"
SHA256 = "4e622ab0aebcf42f50f5c7cabe961cd9628a0706e6fd983c47f99ac6df860e95"


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 check.py /path/to/scan.py")
    scanner = Path(sys.argv[1]).resolve()
    if hashlib.sha256(scanner.read_bytes()).hexdigest() != SHA256:
        raise SystemExit("Scanner hash differs from the reviewed revision; stop and review it.")
    with tempfile.TemporaryDirectory(prefix="agentgrade-synthetic-") as directory:
        root = Path(directory)
        (root / "README.md").write_text(
            "# Synthetic unfinished prototype\n"
            "Roadmap only: add Langfuse tracing and PII redaction.\n",
            encoding="utf-8",
        )
        (root / "agent.py").write_text(
            'def answer(question):\n    return "Placeholder response"\n',
            encoding="utf-8",
        )
        (root / "evals").mkdir()  # Deliberately empty: presence is not a working evaluation.
        completed = subprocess.run(
            [sys.executable, str(scanner), str(root)],
            check=True, capture_output=True, text=True, timeout=30,
        )
        report = json.loads(completed.stdout)
        tracing = report["signals"]["observability"]["tracing_lib"]
        privacy = report["signals"]["governance"]["pii"]
        assert report["files_scanned"] == 2
        assert report["structure"]["eval_dir"] == ["evals"]
        assert tracing["count"] == privacy["count"] == 1
        assert all(hit.startswith("README.md:2:") for hit in tracing["hits"] + privacy["hits"])
        assert "eval_runner" in report["absent"]["evaluation"]
        assert report["structure"]["playbook"] is None
        assert "verdict" not in report and "score" not in report
        print(json.dumps({
            "fixture": "synthetic unfinished prototype; not a client system",
            "scanner_commit": COMMIT,
            "scanner_sha256": SHA256,
            "files_scanned": report["files_scanned"],
            "observed": {
                "tracing_lead": tracing["hits"],
                "privacy_lead": privacy["hits"],
                "evaluation_directory_present": True,
                "evaluation_runner_signal_found": False,
                "playbook_path_found": False,
                "scanner_produced_score_or_verdict": False,
            },
            "review": "Both signal hits are roadmap text; the evaluation directory is empty. No implemented tracing, privacy control or working evaluation was demonstrated.",
            "boundary_checks": "PASS",
        }, indent=2))


if __name__ == "__main__":
    main()
