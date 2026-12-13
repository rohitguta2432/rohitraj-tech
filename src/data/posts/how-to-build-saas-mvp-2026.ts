import type { BlogPost } from '@/types/blog';

export const howToBuildSaasMvp2026: BlogPost = {
  slug: 'how-to-build-saas-mvp-2026',
  updated: "2026-12-13",
  seoTitle: "How to Build a SaaS MVP: Stack, Plan and Cost",
  seoDescription: "How to build a SaaS MVP in 2026: the tech stack, a 6-week MVP plan, honest MVP cost ranges and the freelancer vs agency tradeoff before you hire.",
  title: 'How to Build a SaaS MVP in 2026 — Tech Stack, 6-Week Plan, Real Cost and Who to Hire',
  date: '2026-04-05',
  excerpt: 'The complete guide to building a SaaS MVP: the boring stack that ships, a week-by-week 6-week plan, what an MVP budget actually covers ($5K to $30K vs a $50K+ agency quote), and when a freelancer beats an agency.',
  readingTime: '18 min read',
  keywords: [
    'how to build saas mvp',
    'saas mvp tech stack',
    '6 week mvp',
    '6 week mvp sprint',
    'mvp cost',
    'mvp development cost',
    'mvp vs agency',
    'freelancer vs agency mvp',
    'saas tech stack 2026',
    'startup mvp guide',
  ],
  coverImage: {
    src: '/images/notes/how-to-build-saas-mvp-2026-cover.jpg',
    alt: 'Abstract editorial cover illustrating How to Build a SaaS MVP in 2026',
  },
  sections: [
    {
      id: 'tldr',
      heading: 'TL;DR',
      content: `To build a SaaS MVP in 2026, lock a one-page scope of 1-5 core features plus auth and payments, build it on a boring stack (Next.js, Postgres via Supabase, Vercel, Stripe or Razorpay), and ship it to production in 6 weeks with one senior engineer. Budget honestly: **$5,000-$10,000** for a lean 1-3 feature build, **$15,000-$30,000** for a fuller fixed-scope sprint (3-5 features, billing, a dashboard and integrations), versus **$50,000-$120,000** for the typical agency quote covering similar scope. Infrastructure runs $0-$25 a month until you have real users. A senior freelancer or contractor on a fixed-scope contract ships faster for most MVPs; an agency earns its markup only when you need bespoke design, 3+ engineers in parallel, or long-term managed support.`,
    },
    {
      id: 'what-is-a-saas-mvp',
      heading: 'What Is a SaaS MVP and What Should It Include?',
      content: `By [Rohit Raj](/about) — AI Consultant · [Forward Deployed Engineer](/notes/what-does-a-forward-deployed-engineer-do-2026) · [LinkedIn](https://www.linkedin.com/in/rohitraj2/)

An MVP is the smallest thing you can build that proves people will pay for your solution. It is not a prototype, not a landing page, and definitely not your "full vision" with 30 features. A prototype (clickable Figma mockups or a partial demo) tests whether people understand the idea. An MVP is a deployed product that strangers can sign up for, use, and pay for — it tests willingness to pay.

I have seen founders spend 8 months and $40K-$60K on something nobody wanted. The pattern is always the same: a "comprehensive solution" with admin panels, analytics dashboards, mobile apps, CRM integrations and multi-language support, built for a product that had not been validated with a single customer. I have also helped founders launch in 6 weeks for under $10K and start charging from day one. The difference is scope discipline.

**Your MVP should have:**
- 1-3 core features that solve the main problem (5 at the very most)
- Authentication (sign up, log in, forgot password, email verification)
- A payment flow (Stripe or Razorpay)
- Basic transactional email (signup, password reset, receipts)
- A basic admin view so you can see users and reset passwords

**Your MVP should NOT have:**
- Team collaboration or multi-tenant features
- Advanced analytics dashboards (use a free analytics tool)
- A native mobile app (unless mobile IS the product)
- Multi-language or multi-currency support
- Social login, push notifications, or a public API
- AI features "because investors like AI"

**The test for every feature:** "Will a customer pay for my product WITHOUT this?" If yes, it goes to v2. A useful companion rule: if a single feature is estimated at more than one week, it is either over-engineered or too ambitious for v1. Auth takes 3-5 days. A basic payment flow takes 3-5 days. Your core feature should take 1-2 weeks. Break anything bigger into a version that delivers 80% of the value in 20% of the time.

For myFinancial, the MVP was auth, expense tracking, budget categories and a monthly summary. No investment tracking, no multi-currency, no AI insights. Those came later, after real users said what they actually wanted.`
    },
    {
      id: 'saas-mvp-tech-stack',
      heading: 'What Tech Stack Should You Use for a SaaS MVP in 2026?',
      content: `The wrong question is "what is the best stack?". The right question is "which stack has the most documentation, the largest hiring pool, and the fewest gotchas at the 1,000-user mark?". If you spend a week debating Next.js vs Remix or Postgres vs Mongo, you have already lost a sixth of a 6-week sprint. Pick the boring choice every time.

| Layer | Default pick | When to switch |
|-------|--------------|----------------|
| Frontend | Next.js (App Router) + TypeScript + Tailwind | Not during the MVP |
| UI components | shadcn/ui or DaisyUI | If you already have a design system |
| Backend | Next.js API routes / server actions | Spring Boot for fintech, healthcare or heavy background work |
| Database | Postgres via Supabase | AWS RDS for AWS shops or VPC isolation; never Mongo |
| Auth | Supabase Auth | Clerk if you want pre-built UI; NextAuth for simple cases |
| Hosting | Vercel (or AWS Amplify) | Fly.io, Railway or Render for a Spring Boot backend |
| Email | Resend | SendGrid or AWS SES |
| Payments | Stripe (global) / Razorpay (India) | Custom checkout only with a specific reason |
| File storage | Supabase Storage | S3 + CloudFront on AWS; Cloudflare R2 for high egress |
| Monitoring | Sentry + Plausible or Vercel Analytics | Heavier tooling much later |
| AI (if needed) | One provider, pgvector in Postgres | Multi-provider only after the MVP |
| Mobile | None in v1 | React Native + Expo if app-only is the core mechanic |

**Frontend.** Next.js with the App Router is the boring default: server components for static content, client components for interactivity, server actions for forms. Vercel hosts it for free at MVP scale and the hiring pool is enormous. TypeScript in strict mode is non-negotiable — plain JavaScript MVPs hit type bugs early and you lose days debugging. Use zod for runtime validation at API boundaries. Do not build a design system in a 6-week sprint; shadcn/ui ships accessible primitives that look professional out of the box. Skip Storybook, CSS-in-JS, tRPC and GraphQL in v1.

**Backend.** Use Next.js API routes or server actions if your backend is mostly CRUD — user management, data operations, webhooks. That is most SaaS MVPs, and it means one codebase, one deploy, one mental model. Use Spring Boot when the domain has stateful background jobs, scheduled batch processing, audit logs and transaction guarantees (fintech), healthcare-grade request handling, or heavy AI provider orchestration. ClinIQ AI needed Spring Boot for exactly that reason. Skip NestJS, microservices, gRPC and Kafka in v1. If you are weighing backends, see [Spring Boot vs Node.js for Your Startup Backend](/notes/spring-boot-vs-nodejs-startup-backend-2026).

**Database.** Use Postgres. Supabase is the better fit for solo founders: auth, storage, real-time and row-level security in one place, with a free tier. RDS makes sense when you already run on AWS or need VPC isolation for compliance. Keep the schema normalized in v1 (uuid keys, timestamptz dates, jsonb sparingly), keep migrations in version control, and do not add read replicas yet.

**AI, if your product needs it.** Pick one provider and one pattern: a single client wrapped in one service file, called from server actions or API routes, with pgvector inside your existing Postgres instead of a separate vector database. Skip LangChain, agent frameworks, self-hosted models and fine-tuning before product-market fit. "AI-powered" is not a feature; what the user does with the AI is.

**Mobile.** Most MVPs do not need a native app. A responsive web app works on phones and covers the demo, early adopters and launch. If native is genuinely the core mechanic (offline-first, push as the main loop, app-store distribution as the main channel), use React Native + Expo from day one — but budget it as a separate effort that adds 4-8 weeks.

**Running cost.** A free-tier stack serves your first 1,000 users for **$0-$25 a month**. Supabase's free tier covers a 500MB database plus auth, Vercel's covers hosting and 100GB of bandwidth, Resend covers 3,000 emails a month, and Stripe has no monthly fee (2.9% + 30¢ per transaction). Vercel Pro at $20 a month covers most projects after launch. Compare that with the AWS ECS or Kubernetes, managed database, CI/CD and monitoring bills ($100+, $50+, $30+, $20+ a month) that some agencies propose for an app with zero users.

Finally, pick what your developer knows best. A React expert shipping in 4 weeks beats a developer learning a new framework and shipping in 8. Netflix runs microservices because it serves hundreds of millions of users; your MVP will serve hundreds. Stay monolithic until a single server demonstrably cannot cope.`
    },
    {
      id: 'six-week-mvp-plan',
      heading: 'The 6-Week MVP Plan, Week by Week',
      content: `A real 6-week MVP is a fixed-scope contract: the scope doc is locked before week one, the production deploy happens by day 42, and every week has a single output. If an output slips, scope gets cut — the timeline does not get extended. Most "6-week MVPs" that turn into 12-16 week projects fail here, because scope creeps in around week 3 and the founder is too deep in to push back.

| Week | Focus | What ships by Friday |
|------|-------|----------------------|
| Week 0 (3-5 days) | Scope doc | One-page scope: one-sentence value prop, 3-5 v1 features, max 3 integrations, screens list, explicit "not in v1" list. Stack chosen, fixed price agreed, NDA signed, GitHub repo created with founder access from commit one. |
| Week 1 | Foundations | Project initialized, Postgres provisioned with core schema and migrations, auth working (signup, login, reset, verify), auto-deploy to staging, CI (typecheck, lint, build), error tracking, skeleton UI. Demo: sign up, log in, see an empty dashboard. |
| Weeks 2-4 | Core features | Feature 1 and 2 complete end to end, smaller features 3-5 in first versions, API endpoints for everything user-facing, one domain integration (search, LLM, maps), basic admin actions, mobile-responsive UI. The core user flow works end to end on staging. |
| Week 5 | Billing, integrations, production | Stripe Checkout or Razorpay with subscription plans and tested webhooks, transactional email, production deploy on the founder's domain with SSL, analytics events, SEO basics, error alerts, daily database backups. |
| Week 6 | Bug bash, docs, handoff | Real-user testing with 20-30 bugs logged and most fixed, performance pass (pages under 2 seconds), security pass (RLS, IDOR, secrets), README and schema docs, a 1-hour walkthrough of the codebase, launch assets. |

**Week 1 is deliberately boring.** Nothing user-facing is done, and that is the point. Every hour spent on auth and deployment in week 1 saves an hour in week 4. The riskiest projects demo beautifully in week 2 and then fail to deploy on day 38 because nobody set up production.

**Weeks 2-4 run on a daily staging cadence.** The founder reviews staging every Friday and leaves feedback as GitHub issues. "This is broken" gets fixed. "We should also add..." goes to a v2 backlog reviewed at the start of week 5. Mid-sprint additions are swaps — drop one feature, add one of equal effort — never free extras.

**Week 5 is where most MVPs slip.** Billing is the hardest integration in any SaaS: webhooks, subscription state, refunds, dunning. Do not invent it. Hosted Stripe Checkout or Razorpay Standard handle about 90% of edge cases; the rest goes to v2. The milestone for week 5 is not "the marketing site is live" — it is "a stranger can pay you money".

**What almost always gets cut to v2:** native mobile apps, complex admin panels (simple tables are fine), multi-tenant architecture, AI beyond one integration (RAG, vector search, fine-tuning), bespoke design systems, localization, and real-time collaboration (which alone adds 2-3 weeks). Cutting these is the discipline that makes 6 weeks possible, and v2 is sharper anyway because real users are now telling you what to build.

If your idea genuinely does not fit this box, split it into v1 + v2 sprints (about 12 weeks), or hire a founding engineer for a longer build. Both are valid; the 6-week sprint is the right call when you need to validate before you invest.`
    },
    {
      id: 'mvp-cost',
      heading: 'How Much Does a SaaS MVP Cost? An Honest Range',
      content: `You will see wildly different MVP numbers — $5K, $22K, $87K — sometimes for what sounds like the same product. They are not contradictory; they price different scope, different team shapes and different amounts of process. Here is the reconciled range, with the assumptions behind each band.

| Build type | Typical scope | Team and timeline | Cost |
|------------|---------------|-------------------|------|
| Prototype | Clickable mockups or partial demo, no payments | Designer or developer, days | $500-$2,000 |
| Lean MVP | 1-3 core features, auth, payments, basic admin, free-tier stack | One senior freelancer, 4-6 weeks | $5,000-$10,000 |
| Fixed-scope sprint | 3-5 core features, auth, billing, dashboard, 1-3 integrations | One senior contractor, 6 weeks | $15,000-$30,000 |
| Agency build | Similar scope plus discovery, multi-round design, PM and QA | 2-3 engineers plus PM and designer, quoted ~14 weeks | $50,000-$120,000 |
| Native mobile add-on | React Native + Expo app on top of the web MVP | Separate sprint, 4-6 weeks | $20,000-$40,000 |
| v1 + v2 sprints | Scope too big for one box, split in two | About 12 weeks | $30,000-$50,000 |
| Founding engineer | Longer, open-ended build | About 4 months | $80,000-$140,000 |

**Assumptions that move you between bands:**
- **Feature count is the biggest lever.** Each additional feature adds roughly $1,000-$2,500. Going from 2 core features to 5, plus a dashboard and integrations, is most of the difference between the lean band and the sprint band.
- **Integrations and billing complexity.** A single hosted checkout is cheap; subscription plans, webhooks and multiple third-party APIs push you up.
- **Regulated domains.** Fintech and healthcare need audit trails and stricter data handling, which usually means a Spring Boot backend and the upper half of a band.
- **Design.** Component libraries keep you in the lower bands. Bespoke, design-led UI is real agency-band work.
- **Process.** Discovery phases, multiple design rounds, dedicated QA and project management add cost without adding features.

**What the lean band looks like in practice.** In the $5K-$10K band, a typical solo build breaks down as foundation (weeks 1-2, $1,500-$2,500), core features (weeks 3-4, $2,000-$3,500), and polish plus payments and launch (weeks 5-6, $1,500-$2,500), for $5,000-$8,500 total. Projects I have built or scoped here: MicroItinerary, a travel planner with AI itinerary generation on Next.js, Supabase and AWS Bedrock (~$6K, 4 weeks); a client e-commerce MVP with catalog, cart, Razorpay checkout and order emails (~$7K, 5 weeks); and ClinIQ AI, clinic scheduling on Spring Boot with WhatsApp integration and AI reminders (~$9K MVP, 6 weeks). None had microservices, Kubernetes, custom analytics, mobile apps or multi-language support.

**Where a $50K+ agency quote goes.** One anonymized $87,000 quote a founder shared with me, for a B2B SaaS MVP with auth, billing, a dashboard, three core features and one integration, broke down like this:

| Line item | Cost |
|-----------|------|
| Discovery and requirements (50 hrs) | $6,500 |
| UX design and wireframes (80 hrs) | $9,000 |
| UI design, 3 rounds (100 hrs) | $11,000 |
| Frontend development (180 hrs) | $18,000 |
| Backend development (160 hrs) | $16,000 |
| Database and API design (50 hrs) | $5,500 |
| QA and testing (70 hrs) | $7,000 |
| Project management | $8,000 |
| DevOps and deployment | $4,000 |
| Contingency | $2,000 |
| **Total (quoted 14 weeks)** | **$87,000** |

Roughly 280 hours of that was code-shipping work — about $28K at the agency's ~$100/hour blended rate. The remaining ~$59K was process. My quote for the same scope was a $22,000 fixed-price, 6-week sprint with no discovery, design, PM or buffer line items: those were replaced by a one-page scope doc, a component library, direct founder-to-engineer communication, and fixed scope. Both shipped. The agency build took 18 weeks instead of 14; the sprint took 6.

**Reading a quote.** Above roughly $30K for a single-product MVP, someone is either overbuilding or charging for process you do not need. Below about $1,500, you are buying something that will break in production. And if your "MVP" still costs more than $10K after you have cut everything a customer would pay without, it may be a full product in disguise — revisit what you are trying to validate.`
    },
    {
      id: 'freelancer-vs-agency',
      heading: 'Freelancer vs Agency: Which Ships a SaaS MVP First?',
      content: `Engineer talent is not the difference. The senior at a good agency and a good senior contractor both write production code. The difference is contract structure: a fixed-scope sprint versus an hourly or monthly engagement with soft scope. Across the MVPs I have observed, the 6-week sprint usually ships in 6 weeks, while the "3-month" agency build usually ships in 18-24 weeks.

**Why agency MVPs slip:**
1. **Soft scope plus a discovery phase.** Requirements are gathered as designs appear, so the target keeps moving. Each "small change" in week 2 adds 3-5 days.
2. **Multi-engineer coordination.** Three engineers do not ship 3x faster than one — more like 1.5-2x, with code reviews, merge conflicts and handovers eating the rest.
3. **Ceremony.** Status meetings, stakeholder reviews and reports add 8-12 hours of recurring meetings over a 3-month project, each one a context switch.

This is not negligence. Hourly or monthly billing simply rewards consultative behaviour over shipping. Agency rates also carry account management, sales and overhead: of a $100/hour rate, the engineer may see $40.

**Why a fixed-scope sprint ships on time:**
1. **Scope locked on day one,** with swaps or v2 for anything new.
2. **One senior engineer** owning the whole codebase, with no coordination tax.
3. **Direct founder-to-engineer communication** — no PM, about 30 minutes of check-ins a week, and fixes landing in hours rather than weeks.

| Factor | Senior freelancer / fixed-scope sprint | Agency build |
|--------|----------------------------------------|--------------|
| Typical cost | $5K-$30K depending on scope | $50K-$120K |
| Time to launch | 4-6 weeks | Quoted ~14 weeks, often 18-24 |
| Scope | Fixed, signed before code | Discovered as you go |
| Team | One senior engineer | Senior plus juniors, PM, designer, QA |
| Design | Component library (shadcn, DaisyUI) | Bespoke, multiple rounds |
| Communication | Direct, Slack plus weekly demo | Through PM and status meetings |
| Scales to 3+ engineers | No | Yes |
| Long-term ownership | Handoff to you; portable codebase | Monthly retainer possible |

**Runway is the hidden cost.** If your MVP launches in week 6, you have months of real user feedback before an agency build would even ship. In the $22K vs $87K example, the sprint left $40K-$60K for a v2 built on real data; the agency route often left nothing and pushed the founder toward a bridge round.

**When the agency is the right call:**
- **Bespoke design is the product** — a luxury consumer brand, a design-led marketplace or a creative tool.
- **You need 3+ engineers in parallel,** for example separate buyer and seller apps plus admin, especially against a hard conference, investor or customer deadline.
- **You need 24/7 support or 12+ months of external ownership** for mission-critical B2B software in healthcare, fintech or compliance, with no plan to hire in-house.

**The 5-minute decision tree.** Answer each:
1. Is your scope 5 or fewer core features plus auth, billing and 2-3 integrations? Yes → sprint.
2. Can you commit to fixed scope on day one? Yes → sprint.
3. Do you have a non-negotiable external deadline that needs redundancy? Yes → agency.
4. Will you talk to users after launch and iterate? Yes → sprint.
5. Is your runway under 12 months? Yes → sprint.

Three or more "sprint" answers, take the sprint. If it is mixed, the deciding question is whether you trust yourself to lock scope on day one.

**Already committed to an agency?** Bring your own one-page scope and skip paid discovery; insist on one design round plus one revision on a component library; fold QA into development; ask for fixed price instead of hourly; and pay for one senior instead of a blended team. An agency that refuses fixed price on a clearly scoped MVP is protecting its scope-creep margin.

If your scope sits between the two — too big for a fixed 6-week box, too small to need an agency — [startup MVP development](/services/startup-mvp-development) runs 4-8 weeks with one senior developer. For engagements longer than a sprint, [hire a founding engineer in India](/services/hire-founding-engineer-india).`
    },
    {
      id: 'mvp-mistakes',
      heading: 'What Are the Biggest Mistakes That Kill SaaS MVPs?',
      content: `**1. Building before validating.** Talk to 20 potential customers before writing a line of code. If you cannot find 20 people who say "I'd pay for that," you do not have a business yet. A landing page with a waitlist (no-code is fine here) is the cheapest test.

**2. Choosing tech based on hype.** Kubernetes, microservices and the framework of the month cost you sprint weeks. Use boring, proven technology and migrate later — if you are lucky enough to have that problem.

**3. No payment integration from day one.** If you launch without a way to charge, the mental barrier to adding it grows every day. Billing goes in week 5, not "after we get traction."

**4. Treating the scope doc as a wish list.** Every "small addition" is two days of work, three days of testing and design churn. By week 4 you have 12 half-finished features instead of 5 polished ones.

**5. Building features instead of talking to users.** After launch, your job is customer development. Track three things: signups (is anyone finding you?), activation (do they complete the core action?) and retention (do they come back?). Low signups is a positioning problem, low activation is an onboarding problem, low retention is a value-proposition problem. Every feature request should come from a paying customer, not your imagination.

**6. Solo founder doing everything.** If you are technical, hire a freelancer for design. If you are not, hire a developer. Do not learn React while also validating a business — you will do both poorly.

**Smaller time sinks:** two weeks choosing between Stripe and Paddle, perfecting a schema before you have users, a staging-environment CI/CD setup for an app nobody uses yet, and exhaustive documentation for code that may be thrown away next month. Ship first, optimize later.`
    },
    {
      id: 'how-i-work',
      heading: 'How I Work With SaaS Founders',
      content: `I have built MVPs for healthcare (ClinIQ AI), finance (myFinancial) and travel (MicroItinerary). My process:

1. **Free 30-minute scoping call** — we define the MVP scope, and I tell you honestly whether it fits a lean build, a 6-week sprint, or needs scope cut.
2. **Scope and architecture document** — tech stack, database schema and feature list, including the "not in v1" list. You approve it before we start.
3. **Weekly demos** — every Friday you see working software on staging, not progress reports.
4. **Milestone payments** — 30% to start, 30% at the midpoint demo, 40% at delivery. If the midpoint demo disappoints, we stop and you have spent 30%.
5. **Handoff and support** — full GitHub access from commit one, documented code any senior engineer can take over, and a post-launch bug-fix window (two weeks to 30 days depending on the engagement).

The goal is not the perfect product. It is the smallest thing that can start making money, so the next iteration is funded by revenue instead of savings.

Two posts that pick up where this one ends: [How Much Does It Cost to Build a Mobile App in India? Real Numbers from a…](/notes/how-much-does-it-cost-to-build-mobile-app-india-2026) and [How to Hire a Software Developer: 10 Questions to Ask Before Signing](/notes/how-to-hire-developer-interview-questions).`
    },
    {
      id: 'faq',
      heading: 'Frequently Asked Questions',
      content: `**Q: How long does it take to build a SaaS MVP?**

A focused SaaS MVP takes 4-6 weeks with one experienced developer: a few days of scoping, a week of foundations (auth, database, deployment), three weeks of core features, a week of billing and production deployment, and a final week of bug fixing and handoff. If it is heading past 8 weeks, you are building too much — cut scope rather than extending the timeline.

**Q: How much does a SaaS MVP cost in 2026?**

Roughly $5,000-$10,000 for a lean 1-3 feature build with a freelancer, $15,000-$30,000 for a fuller fixed-scope 6-week sprint with billing, a dashboard and integrations, and $50,000-$120,000 for a typical agency build of similar scope. Each extra feature adds about $1,000-$2,500. Hosting for the first 1,000 users runs $0-$25 a month on free tiers.

**Q: Is a 6-week MVP realistic?**

Yes, if scope is fixed before week one and limited to roughly 3-5 core features plus auth, billing and a few integrations. It stops being realistic when the scope doc is treated as a wish list, when native mobile or real-time collaboration is in v1, or when the build needs several engineers in parallel.

**Q: Should I hire a freelancer or an agency for my MVP?**

For most pre-seed SaaS MVPs, a senior freelancer or contractor on a fixed-scope contract ships faster and costs a fraction of an agency, because there is no discovery phase, PM layer or multi-engineer coordination. Choose an agency when design is the product, when you need 3+ engineers in parallel against a hard deadline, or when you need 24/7 support or long-term managed ownership.

**Q: Should I use no-code tools to build my SaaS MVP?**

Use no-code (Bubble, Webflow) for pre-MVP validation such as a landing page and waitlist. For a product with subscriptions, role-based access or custom logic, you will likely outgrow no-code within months and face an expensive rewrite plus vendor lock-in. Build the real MVP in code you own.

**Q: Do I need a mobile app for my SaaS MVP?**

Almost never. A responsive web app works on phones and tablets. A native app roughly doubles time and cost; it only belongs in v1 when mobile is the product — camera, GPS, offline use, or app-store distribution as the main growth channel.

**Q: What is the most important feature in a SaaS MVP?**

Payment integration. If your MVP cannot accept money, you are building a hobby project. Authentication comes second. One core feature that solves the main problem, plus auth and payments, is a launchable MVP; analytics, team features and integrations belong in v2.`
    }
  ],
  cta: {
    text: 'Ship Your MVP in 6 Weeks',
    href: '/services/6-week-mvp'
  }
};
