# Forward deployed engineer hiring kit

Three templates for hiring a forward deployed engineer (FDE): a job description, an interview scorecard and a paid work-sample brief. Copy them, replace every bracketed field and delete what does not apply. They are planning templates, not legal or employment advice, and they contain no salary or market data. Have your own counsel review any contract, employment or contractor terms.

Read the guide these templates support: [How to hire a forward deployed engineer](/notes/what-does-a-forward-deployed-engineer-do-2026#how-companies-hire-forward-deployed-engineers).

## 1. Job description

**Title:** Forward Deployed Engineer ([full-time | fractional, N days per week | fixed-scope pilot])

**Why this role exists.** [One or two sentences naming the workflow, the users and what does not work today. Example shape: "Our support team answers policy questions by searching four systems by hand. We need one engineer to work with them and ship a tested assistant into their existing tool."]

**What you will do**

- Work directly with [named user group] to understand how [workflow] is done today and where it fails.
- Design, build and deploy software for that workflow in [our | the customer's] environment, including integrations with [systems].
- Write the evaluation: representative examples, expected outputs, failure cases and a release threshold agreed with [decision owner].
- Run a staged rollout with monitoring and a fallback, and hand over code, configuration and a runbook to [receiving team].
- Report what was learned from users back to [product | engineering] so repeated requests become product work.

**What you will not be asked to do.** [State the boundaries: for example quota-carrying sales, general IT support, or continuous on-call outside the agreed hours.]

**What we are looking for**

- Evidence of shipping software that other people used, where you personally wrote and deployed a meaningful part of it.
- Experience working with non-engineering users to turn an unclear request into a scoped problem.
- Practical integration skills in [stack: languages, data stores, APIs, cloud].
- A habit of testing before release: you can describe how you decided something was ready.
- Clear written communication, including saying what is still uncertain.

**How we work**

- Location and overlap: [remote | hybrid | on site at ...]. We need [N] shared working hours per day with [team or customer, time zone]. Planned visits: [discovery, launch, none].
- Access: [what environments and data the engineer will get, and who approves it].
- Decision owner: [name or role of the person who accepts results].
- Engagement: [employment | contract], [start date or window], [duration or review point].

**How we hire**

1. A conversation about the workflow and your past delivery work.
2. A walkthrough of something you built: a repository, a design or a sanitized client example.
3. A paid, bounded work sample using approved data (brief below).
4. A review of the work sample with the people who would use and maintain the result.

## 2. Interview scorecard

Use the same scorecard for every candidate or provider. Score each row from the evidence you saw, not from the title on a CV. Record the evidence in a sentence so two reviewers can compare notes.

| Area | Question to ask | Evidence that supports a strong score | Score (1-4) | Evidence seen |
|---|---|---|---|---|
| Discovery | Tell me about a time the request you were given was not the real problem. | Names the users, what they observed and a decision that changed. | | |
| Implementation | Which parts of this system did you personally build? | Specific components, a tradeoff they chose and a limit they accepted. | | |
| Integration | What was the hardest system to connect, and why? | Describes access, data shape or permission problems and how they were resolved. | | |
| Evaluation | How did you decide it was ready to release? | Representative examples, failure cases, a threshold and who approved it. | | |
| Access and safety | What could the software do, and what was it prevented from doing? | Least-privilege credentials, tested disallowed actions, handling of sensitive data. | | |
| Operations | What happened in the first weeks after release? | Monitoring, an incident or surprise, the fallback and who owned support. | | |
| Communication | Explain that project to someone outside engineering. | Plain language, states uncertainty, does not overclaim results. | | |
| Handover | What did the receiving team get? | Code in the agreed account, a runbook, evaluation results and a named owner. | | |

**Scoring guide**

- **4:** Direct evidence you could inspect, with the candidate's own contribution clear.
- **3:** A specific, consistent account without an artifact you could inspect.
- **2:** A general answer that could describe anyone's project.
- **1:** No relevant example, or the account changed under follow-up questions.

Decide in advance which areas are required for your workflow. A low score in a required area is a reason to stop or narrow the engagement; it should not be averaged away by high scores elsewhere.

## 3. Paid work-sample brief

Fill this in before sending it. Agree the fee and the time limit in writing first.

- **Task:** [One bounded task, for example "connect the staging ticket export to a retrieval index and answer ten approved questions with sources".]
- **Why it matters:** [How this task relates to the real workflow.]
- **Time limit and fee:** [Hours or days] for [agreed fee]. Work beyond the limit needs written agreement.
- **Inputs provided:** [Approved, representative examples. Synthetic or redacted data unless your security owner approves otherwise.]
- **Access granted:** [Repository, staging environment, test credentials.] No production credentials are required for this task.
- **Expected behavior:** [What a correct result looks like for the provided examples.]
- **Failure cases to handle:** [Missing data, a disallowed request, an ambiguous input.]
- **Out of scope:** [What the candidate should not spend time on.]
- **Deliverables:** The change itself, instructions to run it, a short note on what was changed, what is still uncertain and what a maintainer would need next.
- **Reviewers:** [Who will review, including one person who would use the result and one who would maintain it.]
- **Review meeting:** [Date and length.] The candidate walks through the result and answers questions.
- **Ownership of the work:** [State who owns the work-sample output and whether the candidate may reuse or show it.]

**After the review, record**

- Did the result meet the expected behavior on the provided examples? [yes | partly | no, with which examples]
- Which failure cases were handled, and how?
- What did the candidate say was uncertain, and was that accurate?
- What delayed the work that was outside the candidate's control (access, data, decisions)?
- Decision: [proceed to a first milestone | narrow the scope | stop], with the reason.

A work sample shows how someone works on one bounded task with the access you gave them. It is not a prediction of production results for your system.
