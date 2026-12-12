# Short AI project scoping brief

Use this before a first conversation about a defined AI feature or an embedded FDE pilot. Copy the prompts below and answer what you know; mark the rest **unknown**. A chosen model, production access and a completed evaluation plan are not prerequisites for discussing scope. This is a planning template, not an agreed proposal or evidence of results.

## Common inputs

- **One task:** Who does it, what starts it, and what output or decision do they need?
- **Current process and baseline:** How is it done today? Note observed errors, handling time or volume, with the measurement period; mark estimates as estimates. If unmeasured, say so.
- **Desired change:** What should improve, what must stay correct, and which tasks are outside the first scope?
- **Approved examples:** Describe a routine input and expected output, plus a difficult or failed case. Use synthetic or redacted material initially; keep private records in your approved environment. Do not paste credentials.
- **Systems and access:** List sources and destinations, read versus write needs, the owner who can approve access, and whether access is ready, pending or unknown.
- **Decision and delivery owners:** Who accepts the result, who reviews examples, and who receives the code and runbook? Note when they can participate.
- **Constraints:** Data-processing restrictions, an existing repository, deadline and its reason, and dependencies that could delay the first staging path. State any operating-cost limit separately from the engineering scope.

## Choose the starting point

| Starting point | Add these details |
|---|---|
| A defined AI feature | Existing application or prototype, the behavior to add or repair, known failures and what the receiving engineer needs. A repository summary is enough initially; agree access separately. |
| An embedded FDE pilot | Operator role, current workflow steps, handoffs between people and systems, manual fallback, and the internal owner who can make scope and release decisions. |
| Still deciding | The problem and available examples. Record open questions rather than choosing an agent, RAG or a provider before the task is understood. |

Use the [freelance AI engineering service](/services/fractional-ai-engineer) for a defined feature or an evolving AI backlog. Use the [forward deployed engineering service](/services/forward-deployed-engineer) when discovery with operators and integration across their workflow need to happen together.

## Two sample briefs for the same order

These examples are hypothetical. An order says “six blue filters” and the catalog lists both small and large blue filters. Copy the brief closest to your situation and replace the details.

### Feature build with an existing review rule

> Our order desk already handles missing sizes. We need a draft in our existing app. For “six large blue filters”, show the approved large filter code, quantity six and the source line. For “six blue filters”, keep the quantity and source, leave the code blank and flag the missing size. Our product lead will check both drafts against the sample catalog. Our engineer needs the code and repeatable tests. Exclude live orders and customer messages.

### Embedded pilot with an unresolved handoff

> Sales asks the customer about missing sizes, but nobody tracks the order while we wait. Our catalog owner approves substitutions. Work with both teams to agree who follows up and build a staging queue for one order desk. Show us a clarified order and one that stays on hold while the approver is away. Our operations lead will check the decision history and manual follow-up before considering rollout. Staging access is pending. Keep live imports disabled.

## Remote collaboration and review availability

Complete this together before committing dates. Required hours are a constraint to assess, not confirmed availability. Rohit is based in Bengaluru, India (IST, UTC+5:30); record each participant's local time zone and check the actual meeting dates when daylight-saving changes apply.

| Decision | Record for this scope |
|---|---|
| Shared working time | Required participants, time zones, proposed overlap windows and working days; confirm mutual availability |
| Live sessions | AI feature: architecture, demo and release reviews. FDE pilot: operator walkthrough, system-owner decisions, staging review and handover. Name attendees and any required on-site access |
| Written review handoff | Code/demo reference, reproduction steps, evaluation evidence, known failures and the specific decision requested; keep private evidence in approved storage |
| Decisions between sessions | Project workspace, reviewer and backup, response expectation and deadline with time zone; record the decision where the team can find it |
| Blocked work | Missing access or decision, affected milestone, responsible owner, next review time and agreed work that can continue; silence is not approval |
| Coverage boundaries | Delivery sessions, holidays or absences, receiving owner and separately agreed incident contact/coverage |

If a required operator or reviewer cannot participate, revise the plan before accepting the milestone. This worksheet follows [GitLab's guidance to consider participants' time zones and provide written meeting context](https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/); it is a planning aid, not a claim of continuous availability.

## Record the scope-review decision

Complete this part together after the initial review; leaving a field blank does not imply approval.

- Proposed first deliverable and explicit exclusions:
- Baseline to measure or validate; acceptance reviewer and evidence needed:
- Data/access gaps, repair owner and next review date:
- Next step: scope a build / validate a dependency first / consider an ordinary software solution / defer:
- Availability and milestone dependencies to confirm before committing dates:

When a build is agreed, move the relevant decisions into the [delivery and handover brief](/examples/ai-delivery-brief.md). Its evaluation, release and recovery checks belong to delivery planning; you do not need to fill that whole record for the first conversation.
