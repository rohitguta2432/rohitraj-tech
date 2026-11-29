# Prototype readiness: a static scanner boundary you can reproduce

This synthetic example shows why a repository scan needs human review before it becomes delivery evidence. It is not a client result, a complete audit or a production-readiness certification.

The fixture has a placeholder Python function, an empty `evals/` directory and a README that only **plans** tracing and privacy work. The pinned agentgrade scanner finds tracing and PII signals in that roadmap and detects the evaluation directory. None of those observations demonstrates an implemented control or a working evaluation.

## Reproduce the observation

Use Python 3; no package installation, API key or model call is needed. Download and inspect these files before running them:

- [The probe script](./check.py)
- [The recorded output](./result.json)
- [Reviewed scanner source at commit 983e9080ac1de43975ca7b25327e93c12c6c66be](https://github.com/rohitguta2432/agentgrade/blob/983e9080ac1de43975ca7b25327e93c12c6c66be/skills/agentgrade/scripts/scan.py)
- [The project's scoring rubric at the same revision](https://github.com/rohitguta2432/agentgrade/blob/983e9080ac1de43975ca7b25327e93c12c6c66be/skills/agentgrade/references/rubric.md)

In an empty working directory:

```sh
curl --fail --location https://raw.githubusercontent.com/rohitguta2432/agentgrade/983e9080ac1de43975ca7b25327e93c12c6c66be/skills/agentgrade/scripts/scan.py --output scan.py
curl --fail --location https://rohitraj.tech/examples/agentgrade-readiness-probe/check.py --output check.py
# Read both Python files before continuing.
python3 scan.py --self-test
python3 check.py ./scan.py
```

`check.py` checks the scanner's SHA-256 before executing it, creates the fixture in temporary storage and checks the actual report. It does not scan your repository. The output omits temporary absolute paths so it can be compared with `result.json`. `boundary_checks: PASS` means this narrow demonstration behaved as expected; it does not mean the unfinished prototype passed an audit.

Observed on 29 November 2026: both signal hits point to `README.md:2`; the evaluation directory is present, no evaluation-runner signal is found, and the scanner emits neither a score nor a verdict. A missing signal is a search result within this scanner's rules, not proof that an arbitrary implementation cannot exist. The broader agentgrade workflow reads evidence and applies a rubric separately; this probe does not run or calibrate that model-assisted judgment.

## Use the distinction in a scope review

| Static observation | What remains to inspect or run | Delivery decision |
|---|---|---|
| Tracing or privacy terms appear in a roadmap | Follow the call path; exercise an approved synthetic request and inspect permitted diagnostic destinations | Record missing implementation and its repair owner; do not accept the keyword as a working control |
| An evaluation directory exists | Inspect cases and expected outcomes, then execute the versioned runner and retain failed or ungraded cases | Keep evaluation acceptance open until the agreed evidence is available |
| A repository review lists gaps | Rehearse the actual workflow, permissions, integration failures and operator recovery in staging | The release owner decides rollout from agreed runtime evidence; the scan cannot authorize it |

For a prototype takeover, [work with a freelance AI engineer](https://rohitraj.tech/services/fractional-ai-engineer) to separate implemented code, planned work and checks that still need execution. For an embedded pilot, [hire a forward deployed engineer](https://rohitraj.tech/services/forward-deployed-engineer) to connect those gaps to workflow owners, rehearsals and a release decision. [The agentgrade project page](https://rohitraj.tech/projects/agentgrade) describes the broader tool and its current limits.

The scanner source and rubric are primary engineering references, not instructions to copy their thresholds into your engagement. Agree task-specific acceptance with your team; a repository score cannot establish answer correctness, current permissions or safe external actions.
