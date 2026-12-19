import type { BlogPost } from '@/types/blog';

export const whatDoesAForwardDeployedEngineerDo2026: BlogPost = {
  slug: 'what-does-a-forward-deployed-engineer-do-2026',
  updated: "2026-12-19",
  seoTitle: "What Is a Forward Deployed Engineer (FDE)? Role and Skills",
  seoDescription: "A forward deployed engineer (FDE) builds, deploys and supports software inside a customer's own systems. See the role, skills, examples and when to hire one.",
  title: 'What Is a Forward Deployed Engineer? Role, Skills and When to Hire One',
  date: '2026-09-05',
  excerpt: "A forward deployed engineer (FDE) is a software engineer who works with one customer, inside that customer's systems, to build, deploy and support the software they need. The job combines watching how people work, writing integrations and checking that the result holds up under real operating conditions.",
  readingTime: '15 min read',
  keywords: [
    'forward deployed engineer',
    'what is a forward deployed engineer',
    'forward deployed software engineer',
    'forward deployed engineering',
    'what does a forward deployed engineer do',
    'forward deployed engineer meaning',
    'forward deployed engineer role',
    'forward deployed engineer vs software engineer',
    'forward deployed engineer vs solutions engineer',
    'forward deployed engineer skills',
    'hire forward deployed engineer',
    'fractional forward deployed engineer',
    'how to hire a forward deployed engineer',
    'forward deployed engineer hiring process',
    'forward deployed engineer interview',
    'forward deployed engineer interview questions',
    'fde interview loop',
    'forward deployed engineer job description',
    'forward deployed engineer work sample',
  ],
  coverImage: {
    src: '/images/notes/what-does-a-forward-deployed-engineer-do-2026-cover.jpg',
    alt: 'Isometric render of an engineer workstation wired directly into a client control room, illustrating what a forward deployed engineer does',
  },
  sections: [
    {
      heading: 'What is a forward deployed engineer?',
      content: `A **forward deployed engineer (FDE)** is a software engineer who builds, deploys and supports software for one customer, inside that customer's systems. A product engineer builds one capability for many customers. An FDE combines many capabilities to solve one customer's problem.

In practice, an FDE:

- watches how the work is done today and agrees on one outcome to improve
- writes the integrations, data handling and permission checks that the customer's systems need
- releases the software in the customer's environment, then hands over the code, tests and a runbook

By [Rohit Raj](/about) — AI Consultant · Forward Deployed Engineer · [LinkedIn](https://www.linkedin.com/in/rohitraj2/)

The word **deployed** describes where the engineer works in the delivery process. An FDE can join remotely and still spend most of the week working directly with a customer’s users, data and engineering team. A good job description names the users, the systems involved and who supports the deployment after launch.

The title is strongly associated with Palantir. Its [description of software engineering and forward deployed engineering](https://www.palantir.com/careers/students-and-early-talent/) distinguishes engineers building a capability for many customers from engineers combining capabilities to solve a particular customer's problem. That is a useful starting point; read an actual job or engagement description to understand the scope, travel, customer contact and production responsibilities.`,
    },
    {
      heading: 'What does an FDE do on a typical project?',
      content: `Take a distributor that receives orders by email, as an illustration. An FDE watches a buyer match a PDF to the catalogue, learns when a substitution needs approval and connects a draft order to the inventory system. During the pilot, the buyer checks any mismatches. The engineer tracks corrections and tests how to resume manual entry if the integration fails.

If you need someone to own that rollout, see the [forward deployed engineer pilot](/services/forward-deployed-engineer). If your product team already has a clear specification for extracting line items, a [freelance AI engineer](/services/fractional-ai-engineer) can deliver that feature separately.`,
    },
    {
      id: 'fde-examples',
      heading: 'Examples from my own projects that you can check',
      content: `I built each of these projects, and each one covers a task an FDE does for a customer. They are my own products and teaching material, not client results, so the last column says what each one does not prove.

| FDE task | What you can check | What it does not prove |
|---|---|---|
| **Keep a person in charge of uncertain decisions** | [OrderPilot](/projects/orderpilot) turns a purchase order into a draft sales order. The recorded demo shows unclear catalogue matches waiting for a person, and nothing exports until someone approves it. | Results at a real distributor. The catalogue is synthetic, there is no ERP connection and the repository is private. |
| **Limit what an AI agent can change** | [Ballast](/projects/ballast) checks every ad change an AI proposes. In its [public tests](https://github.com/rohitguta2432/ballast-ads/blob/4336c82fdc23891ec181843bc0180da8f2e1b504/engine/tests/engine.rs), a 25% budget increase waits for approval and a 100% increase is blocked. | Live use. The calls that create and edit ads have not been run against a real ad account. |
| **Give an agent access to a database** | [StellarMIND](/projects/stellarmind) is an MCP server with public code. It looks up the relevant tables, writes the SQL and rejects a query that does not start with a read keyword such as SELECT. | That a keyword check is enough. A deployment also needs a database account that cannot write. |
| **Decide whether a release is ready** | The [RAG evaluation harness](/notes/rag-evaluation-harness-retrieval-permissions) runs on your machine without an API key. Its failing example passes 1 of 6 cases and the corrected one passes 6 of 6. | Answer quality in a live system. All six cases are synthetic. |

I publish the misses too. [Agent Autopsy](/projects/agent-autopsy) scans the transcript of an AI agent's run for signs of failure. In its [twelve published test cases](/examples/agent-autopsy-evaluation/README.md), seven matched the expected result and five did not. It flagged normal status polling as a loop, and it did not notice a wrong final answer. That is why a person should review the outcome before anyone treats a clean scan as a sign-off.

If one of these is close to your problem, start with the matching service:

- **People need to approve uncertain cases:** [forward deployed engineer pilot](/services/forward-deployed-engineer)
- **An agent needs access to your internal systems:** [MCP integration consulting](/services/mcp-integration-consultant)
- **You have a defined AI feature to build:** [freelance AI engineer](/services/fractional-ai-engineer)
- **The work is ongoing but not a full-time job:** [fractional FDE engagement](/services/fractional-forward-deployed-engineer)`,
    },
    {
      heading: 'FDE, FDSE and Delta: one role, several titles',
      content: `Search for the role and you will meet three names for the same job.

- **Forward deployed engineer (FDE)** is the common industry title.
- **Forward deployed software engineer (FDSE)** is the title Palantir uses for the role.
- **Delta** is Palantir's internal name for the same engineers. Its product engineers are called Devs.

Palantir's own post, [Dev versus Delta](https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87), sums up the split in two lines: a Dev works on one capability for many customers, and a Delta works on many capabilities for one customer. The post is a few years old and describes one company, so treat it as the origin of the idea, not a rule for every employer.

Other companies use nearby titles for overlapping work: solutions architect, deployment engineer, customer engineer, agent engineer, technical delivery engineer. The title tells you little. Ask three things instead: does this person write production code, do they work in the customer's environment, and do they stay responsible after launch? Three yes answers mean the job is forward deployed engineering, whatever the title says.`,
    },
    {
      heading: 'What is forward deployed engineering?',
      content: `**Forward deployed engineering** is the practice, not the person: a company places engineers with a customer so the software is built and corrected where it is used. A team that works this way is often called an FDE function or a forward deployed team.

A working FDE function needs four things in place:

1. **A named customer outcome.** One workflow and one measure of success, written down before any code.
2. **Access.** Real data, real systems and the people who do the work today.
3. **Authority to ship.** The engineer can deploy inside agreed limits without waiting on a remote product queue.
4. **A path back to product.** Fixes that will repeat at the next customer move into the core product, so each deployment is not a one-off.

Without the fourth, the function turns into custom consulting. Without the second and third, it turns into pre-sales. If you are setting one up, the [fractional engagement model](/notes/fractional-forward-deployed-engineer-engagement-model-2026) shows how to start with one engineer before committing headcount.`,
    },
    {
      heading: 'What an FDE actually does, week to week',
      content: `Job descriptions list "collaborate with customers" and "build and deploy solutions". Here is what that looks like in practice.

**1. Scoping inside the customer's context.** The FDE starts by sitting with the people whose work is supposed to change — the operations lead, the support team, the analyst who runs the monthly report by hand — and mapping what actually happens today. Not the process diagram. The real one, with the spreadsheet nobody admits to.

**2. Finding where the product creates value.** Vendors sell a platform; customers have problems. The FDE translates: "you want fewer escalations, so the agent should triage tickets against your policy documents and route the rest, and here is the data we need to make that reliable."

**3. Building the integration layer.** This is most of the engineering. Connecting the product to the customer's CRM, ticketing system, data warehouse, identity provider. Writing the data pipelines that clean fifteen years of inconsistent records into something a model can use. In AI deployments today, this frequently means building [MCP servers](/services/mcp-integration-consultant) so agents can safely call internal systems.

**4. Deploying into the customer's environment.** Their cloud account, their VPC, their security review, their change-management process. The FDE works with the customer’s security and platform owners to agree on access, review requirements and a release path.

**5. Owning production.** Production ownership needs an explicit agreement: support hours, escalation, rollback authority and the receiving team. The FDE helps diagnose failures and improve the system within that agreed responsibility. For AI systems this includes evaluation: measuring whether the agent's outputs are still correct after the customer's data shifted.

**6. Feeding learnings back to product.** What broke at this customer is what will break at the next ten. A good FDE turns bespoke fixes into product improvements, which is why the role sits between customer and product rather than fully inside either.

The [project examples above](#fde-examples) show several of these tasks in code and demos you can inspect.`,
    },
    {
      heading: 'Forward deployed engineer vs software engineer vs solutions engineer vs consultant',
      content: `The titles overlap and hiring managers mix them up constantly. The clean separation is where the person sits and what they own.

| Role | Sits where | Owns | Writes production code? | Typical failure mode |
|---|---|---|---|---|
| **Software engineer** | Vendor's product team | The product roadmap | Yes | Ships features that do not fit any single customer's workflow |
| **Solutions engineer / sales engineer** | Often pre-sales, between sales and customer | Technical evaluation and solution fit | Varies; prototypes are common | Ownership after the evaluation is unclear |
| **Consultant** | Depends on the engagement | Advice, implementation or both | Depends on scope | Deliverables and implementation ownership are not agreed |
| **Forward deployed engineer** | Inside the customer's environment | The deployed system, through production | Yes, in the customer's stack | Builds a bespoke system that never becomes product (the good FDE prevents this) |

These are typical working patterns, not universal rules. In-house engineers and implementation consultants can also own production outcomes. When hiring an FDE, ask who will work with users, write the integration code, make deployment decisions and support the system after launch.

If you want the extended version of this comparison, the [forward deployed engineer vs solutions engineer vs consultant](/notes/fde-vs-solutions-engineer-vs-consultant-2026) question is the one I get asked most on scoping calls, and the answer is almost always "you have plenty of people who can demo it — you need the person who deploys it."`,
    },
    {
      heading: 'Why AI delivery needs customer-facing engineering',
      content: `Three things happened at once.

**AI pilots kept dying at the demo stage.** Every company ran an LLM proof-of-concept in 2024 and 2025. Most never reached production. The model was fine; the problem was everything around it — data access, permissions, evaluation, integration with systems that predate the internet, and the absence of anyone accountable for pushing it through. Companies discovered that "adopting AI" is an engineering deployment problem, and the deployment problem is different at every company.

**Model vendors learned that usage, not licences, is the business.** An API key nobody integrates generates nothing. OpenAI and Anthropic built forward deployed teams for the same reason Palantir did: the vendor's revenue depends on the customer getting to production, so the vendor pays engineers to make that happen inside the customer's walls.

**Agents raised the stakes of the last mile.** A chatbot that answers questions can be wired up in a week. An agent that files tickets, reconciles invoices, or dispatches technicians has to be connected to real systems with real permissions, tested against real failure cases, and monitored. That is a deployment engineering problem with a security review attached, which is exactly the FDE skill set.

The practical question is how much of this work your team has and who will own it. Full-time employment, an embedded pilot and fractional delivery solve different staffing needs; the title alone does not decide which engagement is appropriate.`,
    },
    {
      heading: 'What forward deployed engineers build in AI companies',
      content: `In 2026 the FDE portfolio is recognisable across companies:

- **Agents that do real work** — ticket triage, dispatch, research, reconciliation, content operations — scoped to one workflow, with a human confirmation gate on anything destructive.
- **MCP servers and tool integrations** that let agents read the CRM, query the warehouse, or file the ticket with least-privilege credentials and an audit trail.
- **Retrieval pipelines (RAG)** over the customer's documents, with the unglamorous data cleaning that decides whether retrieval is accurate.
- **Evaluation harnesses** — the test suite for AI behaviour — so the system proves it works before users meet it and keeps proving it after the data shifts.
- **Guardrails and observability**: prompt-injection defences, rate limits, cost controls, and traces so a failure can be diagnosed rather than guessed at.
- **Enablement for the customer's own engineers**, increasingly including [Claude Code and agentic development workflows](/services/claude-code-consultant) so the team can extend the system without the FDE.

Notice how little of that list is "prompting". The model is the cheap part. The FDE's value is the surrounding system and the ownership of it.`,
    },
    {
      heading: 'Skills that actually matter in an FDE',
      content: `Interview loops for the role usually test coding plus a customer scenario. In practice, the engineers who thrive have a specific mix:

- **Full-stack breadth with integration depth.** Comfortable across API design, data pipelines, auth, cloud deployment, and whatever the customer's legacy stack turns out to be. Depth in one language matters less than the ability to be useful in any of them by Tuesday.
- **Tolerance for ambiguity.** The brief is "make AI useful for our claims team". The FDE has to turn that into a scoped system without waiting for a product manager to write it down.
- **Security and permission instincts.** An agent connected to production systems is a liability until its boundaries are designed. FDEs think in least privilege, read-only defaults, and confirmation gates by reflex.
- **Evaluation discipline.** Knowing that "it worked on the demo data" means nothing, and building the harness that says whether it works on the customer's data.
- **Communication with non-engineers.** Weekly written updates a CFO can read. Explaining why the agent needs access to the ticketing system in words the security team accepts.
- **Ownership.** The defining trait. The FDE does not hand off at "deployed"; they hand off at "your team can run this without me".`,
    },
    {
      id: 'how-companies-hire-forward-deployed-engineers',
      heading: 'How companies hire forward deployed engineers',
      content: `Because the job combines user discovery, building and deploying, integration, evaluation and handover, a good FDE hiring process checks each of those separately. A strong engineer who has never worked with users, or a strong communicator who has not deployed code, leaves a gap someone else has to fill.

**Start with the work, not the title.** Before writing a job description, write down who uses the system, which data and tools it needs, who approves a result and what fails today. A useful FDE job description names that workflow first, then lists what the engineer will do (discovery, building, integration, evaluation, rollout, handover), what they will not do (for example quota-carrying sales or continuous on-call), the shared hours and decision owner, and the interview steps.

**A typical four-step FDE interview loop:**

1. **Workflow conversation.** The candidate hears the real workflow and what fails today. Interviewers listen for questions about users, data and who approves a result — discovery skill before any code is written.
2. **Past-work walkthrough.** The candidate walks through something they built: a repository, a design note or a sanitized client example, and says which parts they personally built, how it was tested and what happened at handover.
3. **Paid work sample.** One bounded task — a staging integration, a retrieval evaluation or a permission test — with approved data, limited access and an acceptance check written down before work starts. Production credentials should not be a condition of a trial.
4. **Review with users and maintainers.** The candidate presents the result to one person who would use it and one who would maintain it, and explains what is still uncertain.

**What is assessed at each stage:**

| Skill | How interviewers check it |
|---|---|
| Discovery with users | A time the request changed after they watched the work being done |
| Building and deploying | Which parts they personally built and shipped, shown in something reviewable |
| Integration | The hardest system they connected and what blocked them |
| Evaluation | How they decided a release was ready, with examples and failure cases |
| Communication and handover | What the receiving team got and who owned the system afterwards |

Questions that tend to separate candidates: *Tell me about a time the problem you were given was not the real problem.* *What could your software do, and what was it prevented from doing?* *What went wrong after release, and how did you find out?* A specific account with a tradeoff and a limit is a stronger signal than a general answer. Puzzle-style coding rounds test a narrower skill than the job needs.

The [FDE hiring kit](/examples/fde-hiring-kit.md) has a fill-in job description, the interview scorecard and a work-sample brief. If you would rather start with one engineer on a bounded outcome than run a full search, the [forward deployed engineer pilot](/services/forward-deployed-engineer) and the [fractional FDE engagement](/services/fractional-forward-deployed-engineer) describe those options.`,
    },
    {
      heading: 'What evidence should an FDE hand over?',
      content: `Ask for a small delivery pack that another engineer can run: the agreed workflow and exclusions, source code, deployment instructions, evaluation cases, known limitations and a named operational owner. For an AI retrieval feature, include tenant-boundary and missing-evidence tests alongside successful examples.

Use the [downloadable AI delivery brief](/examples/ai-delivery-brief.md) to record acceptance criteria before work begins. The [RAG evaluation guide](/notes/rag-evaluation-harness-retrieval-permissions) shows an executable example, while the [RAG budget worksheet](/notes/rag-implementation-cost-worked-budget) separates implementation from maintenance. These artifacts help a buyer evaluate delivery evidence instead of relying on a role title.`,
    },
    {
      heading: 'Three ways to get forward deployed engineering capacity',
      content: `If your AI work is stuck between pilot and production, you have three options.

**1. Hire an FDE in-house.** Right when the AI workload reliably fills a full week, shapes your core roadmap, and you can win a scarce profile against the model vendors hiring for the same title. Expect a long search and a ramp before the first system ships. [How companies hire forward deployed engineers](#how-companies-hire-forward-deployed-engineers) above covers the skills to screen for, the interview loop, the job description and the paid work sample.

**2. Use your model vendor's FDE team.** OpenAI, Anthropic, and the large platforms embed engineers with strategic customers. Excellent if you qualify, but the engagement is naturally biased toward the vendor's platform and reserved for accounts above a certain size.

**3. Bring in a contract or fractional FDE.** One senior engineer who embeds in your environment on either a fixed-scope pilot — one defined production outcome — or a [fractional retainer of fixed days per week](/services/fractional-forward-deployed-engineer). You get the FDE model without the headcount, and the option to convert to a full-time hire once there is a working system to hire onto. This is how I work with companies: [details on the forward deployed engineer engagement here](/services/forward-deployed-engineer).

A useful build-or-rent test: if you cannot name the next twelve months of AI work, rent first. A fractional FDE turns "we should do something with AI" into a shipped system and a prioritised backlog, and that backlog is what tells you whether the full-time hire is justified.`,
    },
    {
      heading: 'When you do not need a forward deployed engineer',
      content: `Honesty about the role's limits:

- **Your problem is product, not deployment.** If you are building an AI product from scratch for many customers, you need product engineers (or a [fractional AI engineer](/services/fractional-ai-engineer) working your backlog), not someone embedded in one customer's operations.
- **You have no systems to integrate with.** A pre-seed startup with a Notion page and an idea needs a [founding engineer](/services/hire-founding-engineer-india) to build the product first. FDEs are most valuable where there is already a business with data, workflows, and constraints.
- **You only need advice.** Architecture reviews and strategy are consultant work. An FDE will happily give the advice, but you are paying for someone who builds; use that.
- **The task is genuinely one-off and tiny.** A single API integration with a clear spec is a freelance task. Do not dress it up as an embedded engagement.`,
    },
    {
      heading: 'Frequently Asked Questions',
      content: `**Q: What does FDE stand for?**
Forward deployed engineer — a software engineer embedded inside a customer's environment to build, deploy, and own a system through to production. The term comes from Palantir, borrowing "forward deployed" from military usage.

**Q: Is a forward deployed engineer the same as a solutions engineer?**
No. A solutions engineer works pre-sales and proves the product can work, usually with demos and prototypes. A forward deployed engineer works post-sale inside the customer's environment, writes production code in the customer's stack, and owns the deployed system.

**Q: Why do AI companies hire forward deployed engineers?**
Because AI models generate value only once they are integrated with a customer's real systems, data, and permissions — and that integration is different at every customer. FDEs are how OpenAI, Anthropic, Palantir, and others get customers from pilot to production.

**Q: What skills does a forward deployed engineer need?**
Full-stack engineering with integration depth, comfort with ambiguity, security and permission instincts, evaluation discipline for AI systems, clear communication with non-engineers, and end-to-end ownership of production outcomes.

**Q: How do companies interview forward deployed engineers?**
A common loop has four steps: a workflow conversation that tests discovery, a walkthrough of past work, a paid and bounded work sample with approved data, and a review of the result with a user and a maintainer. Each step checks a different part of the role: discovery, building and deploying, integration, evaluation and handover.

**Q: Can I hire a forward deployed engineer on contract or fractionally?**
Yes. Contract engagements are typically a fixed-scope pilot with one defined production outcome; fractional engagements are a fixed number of days per week on an ongoing retainer. Both keep the embedded, production-owning nature of the role without a full-time hire.

**Q: What is a forward deployed software engineer (FDSE)?**
The same role under Palantir's job title. FDSE, FDE and Palantir's internal name Delta all describe an engineer who builds and deploys software for a specific customer inside that customer's environment.

**Q: What is forward deployed engineering?**
The practice of placing engineers with a customer so software is built, deployed and corrected where it is used, with repeatable fixes fed back into the core product.

**Q: Is a forward deployed engineer the same as a solutions architect?**
Not usually. A solutions architect designs how a product fits the customer's systems and often stops at the design or the proof of concept. A forward deployed engineer writes and deploys the production code and stays responsible for it after launch. Some companies blur the two, so check who writes the code and who supports it.

**Q: Does a forward deployed engineer have to be on site or in the customer's time zone?**
Not always. The role needs access to users, data and systems, plus enough shared working hours to make decisions quickly. Many engagements run remotely with planned visits for discovery and launch. Agree the overlap hours, response times and visit schedule before work starts.`,
    },
    {
      heading: 'Bottom line',
      content: `A forward deployed engineer is the person who makes software — and in 2026, mostly AI — actually work inside a specific company: scoped in the customer's context, built in the customer's stack, deployed in the customer's environment, and owned through production. The title is new; the job is the oldest one in enterprise software, which is closing the gap between what the vendor sold and what the customer needed.

If you have an AI initiative that keeps stalling between demo and production, that gap is exactly what an FDE closes. I work as a forward deployed engineer for companies that need AI shipped, either as a fixed-scope pilot or on a fractional retainer — [here is how the engagement works](/hire).`,
    },
  ],
  cta: {
    text: 'Hire a Forward Deployed Engineer',
    href: '/services/forward-deployed-engineer',
  },
};
