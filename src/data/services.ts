import type { Service } from '@/types/service';
export type { Service } from '@/types/service';

export const services: Service[] = [
 {
 slug: "mobile-app-development",
 updated: "2026-12-13",
 title: "Mobile App Development",
 metaTitle: "React Native Mobile App Developer in India",
 metaDescription:
 "Hire a React Native and Expo developer in India. Build mobile apps with offline support, production architecture and Play Store deployment.",
 headline: "React Native app development for Android and iOS",
 subheadline:
 "I build Expo apps with local storage, background sync and release builds for both app stores. We start with the task your users need to finish offline.",
 problem:
 "A traveller edits an itinerary on a train while a friend changes the same stop at home. When the phone reconnects, which edit wins? I map those choices with you before we build the sync rules.",
 whatYouGet: [
 "Cross-platform app (Android + iOS) from a single React Native codebase",
 "Offline-first architecture — works without internet, syncs when back online",
 "Tested release builds with an agreed download size and offline behaviour",
 "Play Store and App Store submission with listing optimization",
 "Push notifications, deep linking, and analytics integration",
 "CI/CD pipeline for automated builds and OTA updates via Expo",
 "Post-launch support: bug fixes and 2 feature iterations included",
 ],
 techStack: [
 "React Native",
 "Expo",
 "TypeScript",
 "SQLite",
 "Firebase",
 "Play Store",
 "App Store",
 ],
 timeline: "3-16 weeks",
 costRange: "Custom scope",
 projectPitch: "Build a React Native app that keeps edits offline and syncs them when the connection returns.",
 portfolioSlugs: ["triphive", "sanatanapp", "myfinancial"],
 sections: [
 {
 heading: "How to test an offline workflow",
 paragraphs: [
 "In a trip planner, save a stop in airplane mode, close the app and reopen it. Edit the same trip on another phone, then reconnect both devices. Check that the saved stop survives, retries create no duplicates and the user can resolve conflicting changes. TripHive in the portfolio shows the kind of app this test is for.",
 ],
 },
 ],
 faqs: [
 {
 question: "Why React Native instead of Flutter?",
 answer: "React Native has a larger ecosystem, better third-party library support, and shares code with React web apps if you ever need a web version. Flutter produces slightly larger binaries and has a smaller hiring pool in India. For most business apps, React Native with Expo delivers faster with smaller app sizes.",
 },
 {
 question: "How long does it take to build and launch a mobile app?",
 answer: "A simple app takes 3-5 weeks. Medium complexity (auth, APIs, offline) takes 6-10 weeks. Complex apps with multiple integrations take 12-16 weeks. This includes design implementation, development, testing on real devices, and Play Store submission.",
 },
 {
 question: "What does the Play Store submission process look like?",
 answer: "I handle the entire process: creating your developer account, preparing store listings (screenshots, descriptions, keywords), configuring app signing, submitting for review, and resolving any policy issues. First review typically takes 1-3 days. I also set up CI/CD so future updates can be pushed with a single command.",
 },
 ],
 cta: "Let's Build Your App",
 },
 {
 slug: "ai-chatbot-development",
 updated: "2026-10-07",
 title: "AI Chatbot & WhatsApp Bot Development",
 metaTitle: "AI Chatbot and WhatsApp Bot Developer in India",
 metaDescription:
 "Build AI chatbots and WhatsApp bots for your business, from rule-based flows to LLM-powered assistants with Hinglish support.",
 headline: "AI Chatbots That Actually Work for Indian Businesses",
 subheadline:
 "WhatsApp bots, customer support agents, and LLM-powered assistants — built to handle Hinglish, scale to thousands, and integrate with your existing systems.",
 problem:
 "Your customers are on WhatsApp, not your website. You're losing leads because nobody answers after business hours. Generic chatbot platforms don't understand Hinglish, can't integrate with your CRM, and charge per-message fees that kill your margins. You need a custom solution that feels like talking to a real person.",
 whatYouGet: [
 "WhatsApp Business API integration with automated conversation flows",
 "Choice of rule-based, hybrid, or full LLM-powered responses",
 "Hinglish and multilingual support for Indian customer base",
 "CRM and database integration for real-time data access",
 "Appointment booking, order tracking, and FAQ automation",
 "Analytics dashboard for conversation insights and drop-off points",
 "Handoff to human agents when the bot can't handle a query",
 ],
 techStack: [
 "Spring Boot",
 "Java",
 "WhatsApp Business API",
 "OpenAI / Claude API",
 "PostgreSQL",
 "Redis",
 "Docker",
 ],
 timeline: "2-12 weeks",
 costRange: "Custom scope",
 portfolioSlugs: ["clinicai", "stellarmind"],
 faqs: [
 {
 question: "Should I use an LLM or rule-based chatbot?",
 answer: "Start rule-based if your use case has clear, predictable flows (appointment booking, order status, FAQs). Go LLM-powered if you need the bot to handle open-ended questions, understand context across messages, or deal with unpredictable inputs. A hybrid approach works best for most businesses: rule-based for structured flows, LLM for everything else.",
 },
 ],
 cta: "Build Your Chatbot",
 },
 {
 slug: "full-stack-development",
 updated: "2026-12-13",
 title: "Full-Stack Development & AI Integration",
 metaTitle: "Full Stack Developer: Spring Boot and React",
 metaDescription:
 "Hire a full-stack developer for Spring Boot, React and Next.js. Build an MVP, integrate AI and take your startup's application to production.",
 headline: "Hire a full-stack developer for Spring Boot and React",
 subheadline:
 "I build web applications across the React interface, Spring Boot API and PostgreSQL database. We agree on one user journey and ship it through all three layers first.",
 problem:
 "An order can look complete in the browser while the warehouse still sees stale stock. I trace the request through the API and database, agree which system owns each record and design the recovery path for interrupted updates.",
 whatYouGet: [
 "Full-stack web application with Spring Boot backend and React/Next.js frontend",
 "AI feature integration: chatbots, content generation, search, recommendations",
 "Database design with PostgreSQL, migrations, and data modeling",
 "Authentication, authorization, and role-based access control",
 "REST or GraphQL API design with documentation",
 "CI/CD pipeline, Docker containerization, and cloud deployment (AWS)",
 "Architecture documentation and knowledge transfer for your future team",
 ],
 techStack: [
 "Spring Boot",
 "Java",
 "React",
 "Next.js",
 "TypeScript",
 "PostgreSQL",
 "Kafka",
 "Docker",
 "AWS",
 ],
 timeline: "4-16 weeks",
 costRange: "Custom scope",
 projectPitch: "Connect a React interface to a Spring Boot API, with database migrations and release checks.",
 portfolioSlugs: [
 "retailos",
 "clinicai",
 "microitinerary",
 "stellarmind",
 "myfinancial",
 "sanatanapp",
 "rohitraj-site",
 ],
 sections: [
 {
 heading: "A first release for a multi-tenant app",
 paragraphs: [
 "For a retail product, start with a single stock adjustment. A store manager records a correction, sees the new balance and can trace who changed it. A second store must see only its own records. The review includes a repeated submission, a failed save and a fresh deployment against sample data. See RetailOS below for the wider architecture.",
 ],
 },
 ],
 faqs: [
 {
 question: "How do you choose between different tech stacks?",
 answer: "I pick the stack based on your business needs, not trends. Spring Boot + Java for backend-heavy apps that need reliability and performance. Next.js for SEO-critical marketing sites and content platforms. React Native for mobile. PostgreSQL for most databases. I'll explain every choice and trade-off before writing a line of code.",
 },
 {
 question: "Why hire a freelancer instead of an agency?",
 answer: "Agencies assign junior developers to your project and charge senior rates. With me, you get the same senior engineer from day one to deployment. No project manager telephone game, no surprise billing, no handoff between teams. I've built and shipped 6+ production systems — you're hiring the person who does the actual work.",
 },
 {
 question: "How do we get started?",
 answer: "Send me a message describing what you want to build. I'll reply within 24 hours with initial thoughts. We then do a free 30-minute call to discuss scope, timeline, and budget. If we're aligned, I send a detailed proposal with milestones and fixed pricing. No hourly billing surprises.",
 },
 ],
 cta: "Start Your Project",
 },
 {
 slug: "fintech-app-development",
 updated: "2026-12-13",
 title: "Fintech & Financial App Development",
 metaTitle: "Fintech App Developer in India",
 metaDescription:
 "Hire a fintech app developer in India for payment integration, settlement matching and exception review. See a worked payout example and LedgerMatch.",
 headline: "Fintech app development for payments and reconciliation",
 subheadline:
 "I build payment integrations, reconciliation tools and financial dashboards. Start with one transaction path and a sample of the exceptions your team resolves manually.",
 problem:
 "A payout can cover several orders, fees and partial refunds. The useful question for the person closing the books is which records explain the difference and which transactions still need review.",
 whatYouGet: [
 "Tax regime comparison calculators with real-time rule updates",
 "Payment gateway integration (Razorpay, Stripe, UPI)",
 "Investment portfolio dashboards with live market data",
 "Offline-first architecture for financial data access anywhere",
 "Encryption at rest, access controls and transaction audit logs",
 "Automated financial report generation (PDF/Excel)",
 "Multi-currency support and GST-compliant invoicing",
 ],
 techStack: [
 "React Native",
 "Spring Boot",
 "PostgreSQL",
 "Razorpay",
 "Stripe",
 "Dexie/IndexedDB",
 "Redis",
 ],
 timeline: "6-16 weeks",
 costRange: "Custom scope",
 projectPitch: "Reconcile payment exports with orders and surface exceptions for a finance reviewer.",
 portfolioSlugs: ["ledgermatch", "myfinancial"],
 sections: [
 {
 heading: "What a reconciliation review looks like",
 paragraphs: [
 "Take a fictional pair of payments for ₹600 and ₹400, a ₹100 refund and a ₹20 fee. The expected payout is ₹880. If the bank export shows ₹870, the screen should flag the ₹10 gap, preserve the source rows and let a reviewer investigate. Reimporting the same file should leave the balance unchanged. LedgerMatch is a public example to inspect.",
 ],
 },
 ],
 faqs: [
 {
 question: "Do you handle RBI compliance and payment regulations?",
 answer: "I build apps that follow RBI guidelines for digital payments and data storage. This includes proper KYC flow integration, transaction audit trails, and secure data handling. For specific regulatory requirements (like payment aggregator licenses), I'll work with your compliance team to ensure the technical implementation matches legal requirements.",
 },
 {
 question: "How do you handle financial data privacy and security?",
 answer: "All financial data is encrypted at rest and in transit. I implement role-based access control, API rate limiting, and comprehensive audit logging. Sensitive data like bank account numbers are tokenized. The architecture follows OWASP security guidelines and I conduct security reviews before deployment.",
 },
 {
 question: "Can you build an app that works offline for financial calculations?",
 answer: "Yes — my fintech apps use offline-first architecture with IndexedDB/Dexie for local storage. Users can access their financial data, run tax calculations, and view portfolio summaries without internet. Data syncs automatically when connectivity returns, with conflict resolution for any concurrent changes.",
 },
 ],
 cta: "Build Your Fintech App",
 },
 {
 slug: "healthcare-clinic-app",
 updated: "2026-10-07",
 title: "Healthcare & Clinic App Development",
 metaTitle: "Healthcare and Clinic App Developer in India",
 metaDescription:
 "Build clinic management software, patient booking bots and WhatsApp workflows for Indian healthcare teams, with clear data and access boundaries.",
 headline: "Digital Solutions for Clinics & Healthcare",
 subheadline:
 "WhatsApp booking bots, patient management systems, and clinic dashboards — built for how Indian healthcare actually works.",
 problem:
 "12 lakh+ Indian clinics run on phone calls and paper diaries. Patients call multiple times, double bookings happen daily, and revenue leaks through manual processes.",
 whatYouGet: [
 "WhatsApp booking bot — patients book appointments via chat, no app download needed",
 "Patient management system with medical history and visit tracking",
 "Automated appointment reminders via WhatsApp and SMS",
 "Clinic dashboard with daily schedule, revenue tracking, and patient analytics",
 "Multi-doctor and multi-location support",
 "Digital prescription generation and sharing",
 "Queue management system for walk-in patients",
 ],
 techStack: [
 "Spring Boot",
 "Twilio WhatsApp API",
 "PostgreSQL",
 "Redis",
 "Docker",
 "React",
 "AWS",
 ],
 timeline: "4-12 weeks",
 costRange: "Custom scope",
 portfolioSlugs: ["clinicai"],
 faqs: [
 {
 question: "Is the system HIPAA compliant?",
 answer: "I build with HIPAA-awareness in mind: encrypted patient data, access controls, audit trails, and secure API design. For full HIPAA compliance certification, you'll need a compliance officer to review the final implementation. The technical architecture supports all HIPAA technical safeguard requirements out of the box.",
 },
 {
 question: "How is patient data stored and protected?",
 answer: "Patient data is stored in encrypted PostgreSQL databases with row-level security. All API endpoints require authentication. Medical records are access-controlled — only authorized staff can view patient history. The system maintains complete audit logs of who accessed what data and when.",
 },
 {
 question: "Does the WhatsApp bot comply with Meta's business policies?",
 answer: "Yes. The bot uses the official WhatsApp Business API through Twilio, which ensures compliance with Meta's policies. Message templates are pre-approved for appointment confirmations and reminders. The bot follows opt-in requirements — patients must initiate the first conversation. No spam, no unsolicited messages.",
 },
 {
 question: "Can this integrate with existing hospital management systems?",
 answer: "Yes. I build REST APIs that can integrate with existing HMS/EHR systems. If your current system has an API, I'll connect to it. If not, I can build data import tools to migrate existing patient records. The system is designed to work standalone or as part of a larger healthcare IT ecosystem.",
 },
 ],
 cta: "Digitize Your Clinic",
 },
 {
 slug: "startup-mvp-development",
 updated: "2026-10-07",
 title: "Startup MVP Development",
 metaTitle: "Startup MVP Developer in India",
 metaDescription:
 "Ship a startup MVP in four to eight weeks. Full-stack development and AI integration, with one engineer responsible from idea to production.",
 headline: "Ship Your MVP. Validate Your Idea. Move Fast.",
 subheadline:
 "From idea to production in 4-8 weeks. One senior developer, no agency overhead, no inflated quotes. Just a working product your users can try.",
 problem:
 "You have a startup idea. Agencies quote bloated proposals and 6-month timelines. You don't need an agency — you need one senior developer who can architect, build, and deploy.",
 whatYouGet: [
 "Product architecture and technical planning before writing code",
 "Full-stack development — frontend, backend, database, and APIs",
 "Database design with proper migrations and data modeling",
 "Cloud deployment on Vercel, AWS, or Supabase — production-ready from day one",
 "Basic analytics and user tracking to validate your hypothesis",
 "Authentication and user management out of the box",
 "Post-launch iteration: 2 rounds of feature changes based on user feedback",
 ],
 techStack: [
 "Next.js",
 "React",
 "Spring Boot",
 "PostgreSQL",
 "Vercel",
 "AWS",
 "Supabase",
 "TypeScript",
 ],
 timeline: "4-8 weeks",
 costRange: "Custom scope",
 portfolioSlugs: ["microitinerary", "myfinancial", "sanatanapp"],
 faqs: [
 {
 question: "How do we scope the MVP to stay under budget?",
 answer: "We start with a free 30-minute call where I help you identify the core value proposition — the one thing your product must do well. Everything else gets pushed to v2. I'll send a written scope document listing exactly what's included, what's not, and why. This keeps the build focused and the budget predictable.",
 },
 {
 question: "What's included in the MVP and what's not?",
 answer: "Included: core feature set (3-5 main features), user auth, basic UI/UX, database, API, deployment, and 2 iteration rounds. Not included: mobile apps (that's a separate project), complex admin panels, third-party integrations beyond 2, and custom design (I use clean component libraries). We can always add these in v2.",
 },
 {
 question: "What happens after the MVP is launched?",
 answer: "After launch, you get 2 weeks of bug-fix support included. Then we look at user feedback together and plan v2. I can continue as your technical partner on a monthly retainer, or I hand off the codebase with documentation so another developer can take over. The code is clean, well-structured, and yours from day one.",
 },
 {
 question: "Do you sign NDAs? Who owns the code?",
 answer: "Yes, I sign NDAs before we discuss your idea. You own 100% of the code, design, and intellectual property from the moment it's written. I'll give you full access to the GitHub repository from day one. After the project ends, you have complete ownership and can do whatever you want with the codebase.",
 },
 ],
 cta: "Build Your MVP",
 },
 {
 slug: "6-week-mvp",
 updated: "2026-10-07",
 title: "6-Week MVP Sprint",
 metaTitle: "6-Week MVP Sprint: Founding Engineer for Hire",
 metaDescription:
 "Ship a production-ready MVP in six weeks with fixed scope, senior engineering, regular demos and a clean code handoff to your team.",
 headline: "Ship a Production MVP in 6 Weeks — Not 6 Months",
 subheadline:
 "Fixed-scope MVP sprint for founders who need to validate an idea fast. You own the code from day one, with clean handoff and room to keep collaborating after launch.",
 problem:
 "You have a validated idea and no technical co-founder. Hiring a founding engineer means a long ramp, a major long-term commitment, and weeks of onboarding before a single feature ships. A fractional CTO writes zero code. AI builders like Lovable stall out at 500 users or the moment you need custom auth, payments, or compliance. You need someone who can ship a real product in 6 weeks, hand it to you cleanly, and keep supporting you if the sprint turns into something bigger.",
 whatYouGet: [
 "Full-stack web app (Next.js or Spring Boot + React) — auth, billing, core features, deployed",
 "Production deployment on Vercel or AWS with CI/CD, monitoring, and Sentry error tracking",
 "Database design, migrations, seed data, and backup strategy",
 "Up to 3 integrations: Stripe/Razorpay, SendGrid/Resend, and one domain API of your choice",
 "Clean code you own on day one — GitHub access from the first commit, zero lock-in",
 "Written 1-page scope doc before we start — fixed-scope, fixed deliverables, no scope creep",
 "Post-launch: 2 weeks of bug-fix support + 1-hour knowledge transfer call included",
 "Option to extend on a month-to-month retainer or hand off clean to your next hire",
 ],
 techStack: [
 "Next.js",
 "React",
 "TypeScript",
 "Spring Boot",
 "PostgreSQL",
 "Supabase",
 "Vercel",
 "Stripe",
 "Razorpay",
 ],
 timeline: "6 weeks",
 costRange: "Custom scope",
 portfolioSlugs: ["myfinancial", "microitinerary", "sanatanapp"],
 faqs: [
 {
 question: "Why 6 weeks and not 3 months?",
 answer: "Six weeks is long enough to ship a real product with auth, payments, and 3-5 core features — and short enough to stay fixed-scope without burning budget on meetings. Most 3-month MVP builds are 6 weeks of actual work plus 6 weeks of scope creep, committee decisions, and waiting on feedback. A 6-week timeline forces us to pick the core value proposition on day one and ship it. Everything else becomes v2.",
 },
 {
 question: "How is this different from hiring a founding engineer?",
 answer: "A full-time founding engineer is a 12+ month commitment before you know exactly what the product needs. A 6-week MVP sprint is fixed-scope, fast to start, and built around a concrete launch. You get senior code quality — I am a senior engineer, not a template installer — plus clean docs and handoff. When you hit product-market fit and raise a seed round, you can hire onto a working product with real users, which means better candidates and a clearer role.",
 },
 {
 question: "How is this different from a fractional CTO?",
 answer: "A fractional CTO works 10-20 hours per week on strategy, architecture, and team management — and writes zero code. If you are pre-product, there is nothing for a fractional CTO to manage. You are paying for advice when you need a builder. This sprint is the opposite: I write the code, ship it, and hand it to you. If you later need a fractional CTO to lead a team of engineers post-PMF, I can recommend good ones. Pre-PMF, you need a builder, not an advisor.",
 },
 {
 question: "What if my Lovable or Bolt app already exists and is breaking?",
 answer: "This service also covers rescue contracts for apps built on Lovable, Bolt, v0, Cursor, or similar AI builders. I audit the exported code, fix the critical bugs (auth, payments, RLS, performance), and either stabilize the stack or rebuild the broken parts — depending on your timeline and revenue. Rescue engagements typically take 2-4 weeks. If a full rebuild is the right call, it folds into the standard 6-week sprint.",
 },
 {
 question: "Who owns the code and intellectual property?",
 answer: "You own 100% of the code, design, database schema, and IP from the moment it is written. I sign NDAs before we discuss your idea. You get full GitHub access from the first commit — not at the end of the project. All infrastructure (Vercel, Supabase, AWS) is set up under your accounts, paid on your cards. When the sprint ends, you can continue with me on a retainer, hire another developer, or bring it in-house. The code is clean, documented, and portable by design.",
 },
 {
 question: "What happens if we go over 6 weeks?",
 answer: "The scope doc we agree to on day one is fixed. If the scope is correct, we finish in 6 weeks — I have done this 10+ times. If you want to add features mid-sprint, we either swap them in (drop an equivalent-effort feature) or push them to a v2 sprint at the same day rate. You never get a surprise invoice. The fixed-scope contract is what makes this predictable; without it, every MVP timeline slips.",
 },
 {
 question: "Can this become a longer-term role after the sprint?",
 answer: "Yes. The first sprint is designed to prove working style, product judgment, and shipping speed. After launch, we can continue as a monthly retainer, interim engineering lead, advisor, or deeper technical partner if both sides know the fit is real.",
 },
 ],
 cta: "Scope Your 6-Week MVP",
 },
 {
 slug: "hire-founding-engineer-india",
 title: "Hire a Founding Engineer in India (2026)",
 metaTitle: "Founding Engineer for Hire in India",
 metaDescription:
 "Hire a founding engineer in India for a production MVP in six weeks. Get direct GitHub access, senior engineering and a clean handoff.",
 headline: "Founding Engineer for Hire in India — Without the 12-Month Lock-In",
 subheadline:
 "Pre-seed founders can skip the slow recruiting cycle and ship with a senior builder instead. Same code quality. 6 weeks to production. You own the GitHub from day one.",
 problem:
 "You searched 'hire founding engineer India' because you read every YC essay that says the first technical hire is the most important one. Then you priced it: a senior base salary, 4-8 weeks of recruiting, another 4 weeks of onboarding before they ship a feature, and a major long-term commitment before the product is even proven. Most pre-seed founders do not need that much hiring process in 2026 — they need a senior builder who has shipped 10 MVPs and can turn a clear scope into production software.",
 whatYouGet: [
 "Senior India-based engineer (6+ years, 29+ shipped products) — same calibre as a US founding-engineer hire",
 "Production MVP in 6 weeks: auth, billing, core features, deployed, monitored",
 "Fixed-scope contract — no hourly billing, no surprise invoices, clear launch milestones",
 "Full GitHub access from commit one — you own 100% of code, IP, and infrastructure",
 "Direct Slack / WhatsApp communication with the engineer, not a project manager",
 "Written 1-page scope doc before code is written — fixed deliverables, no scope creep",
 "Stack you can hire onto later: Next.js, React, TypeScript, Spring Boot, Postgres — not niche frameworks",
 "Optional month-to-month retainer after launch, or clean handoff to your first full-time hire",
 ],
 techStack: [
 "Next.js",
 "React",
 "TypeScript",
 "Spring Boot",
 "Java",
 "PostgreSQL",
 "Supabase",
 "Vercel",
 "AWS",
 "Stripe",
 ],
 timeline: "6 weeks (sprint) or 3-12 month retainer",
 costRange: "Custom scope",
 portfolioSlugs: ["myfinancial", "microitinerary", "sanatanapp", "stellarmind", "clinicai"],
 faqs: [
 {
 question: "Why hire a founding engineer in India instead of the US?",
 answer: "US founding engineers usually come with the highest year-one burn line and the slowest recruiting cycle. India founding engineers can lower burn, but a full-time hire is still a major commitment before the product is proven. A senior India contractor on a 6-week sprint gives a pre-seed startup the cleaner path: same code quality, faster start, focused scope, and no long-term lock-in that hurts your next round.",
 },
 {
 question: "Is a senior contractor really the same as a founding engineer?",
 answer: "Code-quality wise, yes. Commitment wise, no — and that is the trade-off. A founding engineer is on the cap table for 4 years, owns the codebase as theirs, and will fight for it at 11pm on a Sunday. A senior contractor ships your MVP, hands it over, and disappears until you call them back. For pre-PMF, the contractor model is better because you do not yet know what you are building. You do not want to dilute equity on a thesis you have not validated. Once you raise a seed round and have a working product with users, you can then hire a founding engineer onto a real codebase — which means less equity (the company is worth more) and better candidates (the role is less risky).",
 },
 {
 question: "What does 'founding engineer in India' actually look like in 2026?",
 answer: "Most India-based founding-engineer roles in 2026 are remote, async, and pay in USD. They run on Slack, ship via GitHub, and meet weekly on Zoom. The senior contractor model strips this further: no Slack channels you have to manage, no 1:1s, no performance reviews. You hire for a 6-week sprint, you get a working product, you decide if you want a retainer afterwards. This is how 36% of solo-founded startups in 2026 are operating — they do not have employees, they have contracted senior engineers on rotation.",
 },
 {
 question: "How is this different from hiring on Toptal, Arc, or Uplers?",
 answer: "Marketplaces like Toptal, Arc, and Uplers are recruiter-first. You post a brief, they match you with 3-5 candidates, you interview each one, you onboard the chosen one for 2-4 weeks before they ship. Markup is added on top of the engineer's rate. With me, you talk to the engineer directly on call one. The portfolio is public (29 shipped products on GitHub) and the start is immediate. No middleman, no markup, no recruiter telling you what the engineer's strengths are.",
 },
 {
 question: "What if I do need a full-time founding engineer eventually?",
 answer: "After the 6-week sprint, you have three options: (1) extend on a monthly retainer with me as your interim engineering lead while you raise a seed round, (2) hire a full-time founding engineer onto the existing codebase (better terms because the product is real), or (3) bring engineering in-house. I have helped founders do all three. The codebase is documented, conventional, and clean enough that any senior engineer can take over in two weeks. That is a deliberate design choice — your team should never depend on me staying.",
 },
 {
 question: "What if my startup is in a regulated industry (fintech, healthcare)?",
 answer: "I have shipped fintech (MyFinancial — tax engine, offline-first portfolio dashboard), healthcare (clinicAI — patient management with HIPAA-aware data handling), and AI products in production. For regulated industries, the 6-week sprint covers a compliant MVP — encryption at rest, audit logs, role-based access, secure secret management. For full compliance certification (HIPAA, SOC 2, RBI), you will need a compliance officer to audit the final implementation, but the technical architecture supports it out of the box.",
 },
 {
 question: "Can this become a longer-term technical partnership?",
 answer: "Yes, if the first sprint proves the fit. I prefer starting with a clear scoped engagement so both sides see how we work together. After that, we can discuss a retainer, advisor role, or longer-term technical partnership.",
 },
 ],
 cta: "Hire a Founding Engineer",
 updated: "2026-10-07",
 related: [
 {
 href: "/services/6-week-mvp",
 label: "6-Week MVP Sprint",
 description: "The fixed-scope engagement most pre-seed founders end up choosing.",
 },
 {
 href: "/services/hire-fractional-cto-india",
 label: "Hire a Fractional CTO in India",
 description: "Honest scoping for whether you need advice or a builder.",
 },
 {
 href: "/services/forward-deployed-engineer",
 label: "Hire a Forward Deployed Engineer",
 description: "If the product is AI-first, this is the engagement that ships agents and LLM features to production.",
 },
 ],
 },
 {
 slug: "hire-fractional-cto-india",
 updated: "2026-10-07",
 title: "Hire a Fractional CTO in India — Or Skip Straight to a Builder",
 metaTitle: "Fractional CTO in India: When to Hire One",
 metaDescription:
 "Decide whether your startup needs a fractional CTO or a hands-on founding engineer. Compare technical leadership with direct product delivery.",
 headline: "Hire a Fractional CTO in India — Only If You Already Have a Team to Lead",
 subheadline:
 "Fractional CTOs charge senior-executive retainers for advice. Pre-PMF, you do not need advice — you need shipped code. Here is when a fractional CTO is the right call, and when a senior contractor wins.",
 problem:
 "Searches for 'hire fractional CTO India' have tripled since 2024 because every agency rebranded their consulting arm with the title. The vast majority of pre-seed founders who hire a fractional CTO end up paying senior-executive retainers for strategy meetings, architecture reviews, and hiring help — none of which writes a line of code. If you have no product, no team, and no users, a fractional CTO has nothing to lead. You are paying for advice you cannot act on. The fractional CTO is the right hire post-seed when you have engineers and need direction. Pre-seed, you need a builder.",
 whatYouGet: [
 "Honest 30-minute scoping call: do you actually need a fractional CTO, a builder, or both?",
 "If you need a builder: 6-week MVP sprint, fixed-scope, full GitHub from day one",
 "If you need a fractional CTO: I refer you to one of three vetted CTOs I trust (no commission)",
 "If you need both: I ship the MVP and a fractional CTO joins post-launch to lead your next hires",
 "Architecture review before you commit to any vendor — saves you from mistakes",
 "Written tech-spend audit if you already have a team — what is overbuilt, what is missing",
 "Clear scope, no annual retainer trap, no hourly billing surprises",
 ],
 techStack: [
 "Next.js",
 "Spring Boot",
 "PostgreSQL",
 "AWS",
 "Vercel",
 "Stripe",
 "Razorpay",
 "Supabase",
 ],
 timeline: "30-min scoping call same week / 6-week sprint if you need a builder",
 costRange: "Free scoping call",
 portfolioSlugs: ["myfinancial", "microitinerary", "sanatanapp", "stellarmind"],
 faqs: [
 {
 question: "When does a startup actually need a fractional CTO in 2026?",
 answer: "Three scenarios: (1) you have raised a seed round, hired 2-5 engineers, and need senior architecture guidance you cannot afford full-time; (2) you are non-technical and your existing engineering team is making decisions you cannot evaluate; (3) you are pre-acquisition or fund-raising and need a senior technical voice for due diligence. In all three cases, you have a team or a product. Pre-product, pre-team, you do not need a fractional CTO — you need a builder.",
 },
 {
 question: "Why would you talk founders out of hiring a fractional CTO?",
 answer: "Because most of the founders who book a 'fractional CTO scoping call' walk away realizing they wanted someone to write code, not strategize. I am cheaper, faster, and more useful for that need. If you genuinely need a strategic CTO, I refer you to one — I do not pretend to be one. Honest scoping costs me a few minutes. Mismatched engagements cost both of us months.",
 },
 {
 question: "What is the difference between a fractional CTO and a senior contractor?",
 answer: "Fractional CTO writes zero code, attends 4-6 hours of meetings per week, and reviews architecture decisions. Senior contractor writes 100% of the code on a sprint, attends one weekly check-in, and ships features. A fractional CTO is leverage on top of a team. A senior contractor is the team, until you can afford a permanent one. Pre-PMF you need leverage on yourself — meaning, a builder. Post-PMF, you might need leverage on a team — meaning, a fractional CTO.",
 },
 {
 question: "Can you do both — ship the MVP and act as fractional CTO afterwards?",
 answer: "For 1-2 month transitions, yes. After the 6-week sprint, I can stay on a part-time retainer for 1-2 months while you hire a permanent CTO or founding engineer. This is the most common path my clients take. After that handoff window, I refer you to a dedicated fractional CTO so you get someone whose full job is leadership, not building.",
 },
 {
 question: "Will you sign an NDA before the scoping call?",
 answer: "Yes. NDAs are signed before the first scoping call. I treat every founder conversation as confidential. The scoping call is free, 30 minutes, and ends with a written summary of what you actually need — even if that recommendation is 'hire someone else'.",
 },
 ],
 cta: "Book a Free Scoping Call",
 },
 {
 slug: "forward-deployed-engineer",
 enquiryBrief: {
 title: "Discuss one workflow for an FDE pilot",
 introduction: "Describe the workflow you want to improve and who does it today. I’ll reply to your email to clarify the pilot scope and next step.",
 prompts: [
 "Which operator does the task, and where do people hand work to each other?",
 "Which systems provide inputs or receive changes, and who can approve access?",
 "Where does the current process get stuck? Include a deadline and internal decision owner if known.",
 ],
 placeholder: "Example: Helpdesk-to-billing refunds, with manual exception review. Access is still unknown.",
 },
 pageGuide: {
 title: "Plan your FDE pilot and team handover",
 links: [
 { label: "When to hire an FDE", href: "#engagement-scope" },
 { label: "Why pilots stall before production", href: "#pilot-stalls" },
 { label: "Pilot plan", href: "#pilot-plan" },
 { label: "Acceptance and release decision", href: "#acceptance" },
 { label: "Limited rollout and cutover", href: "#rollout-plan" },
 { label: "Operator drills and handover", href: "#operator-readiness" },
 { label: "Action permissions", href: "#action-permissions" },
 { label: "Public engineering evidence", href: "#project-evidence" },
 { label: "Handover and engagement FAQs", href: "#service-faqs" },
 { label: "Delivery brief and further reading", href: "#delivery-resources" },
 ],
 },
 title: "Hire a Forward Deployed Engineer (AI)",
 metaTitle: "Hire a Forward Deployed Engineer (AI FDE)",
 metaDescription:
 "Hire a forward deployed engineer for an AI pilot in your systems. Review sample scopes, acceptance tests, rollout decisions and handover with Rohit Raj.",
 headline: "Hire a forward deployed engineer for an AI pilot",
 subheadline:
 "I work alongside your operators and engineers to deploy one workflow in your systems. We agree on a rollout test, review failures together and leave your team with the code and a runbook.",
 problem:
 "An AI pilot can work in a demo while the route to production is still unclear: who grants data access, how permissions are enforced, what happens when the model fails, and who supports the feature after launch. I work with your operators and engineers to turn those questions into a scoped build in your environment. The engagement covers workflow discovery, implementation, evaluation, and an agreed rollout and handover.",
 whatYouGet: [
 "An AI consultant who works as a forward deployed engineer — embedded in your Slack, your standups, your codebase",
 "AI systems: agents, RAG pipelines, LLM features and MCP integrations, with rollout, monitoring and a support window agreed in the scope",
 "A fixed-scope pilot with a rollout decision, or ongoing fractional delivery on agreed days each week",
 "Evaluation harnesses before launch, with recorded results and visible failure cases",
 "Work in your repository from day one, with custom-work ownership agreed and third-party dependencies disclosed",
 "Weekly written progress notes a non-technical founder can read",
 "Handoff documentation so your team can run the system without me",
 ],
 techStack: [
 "Claude API",
 "MCP",
 "AI Agents",
 "RAG",
 "Evals",
 "TypeScript",
 "Python",
 "AWS",
 ],
 timeline: "Fractional: ongoing, 2 days/week. Pilot: fixed scope.",
 costRange: "Scoped per engagement",
 projectPitch: "Work with operators to pilot one workflow in your systems and hand it over to your team.",
 portfolioSlugs: ["stellarmind", "agent-autopsy", "claude-autodev", "orderpilot", "agentgrade"],
 faqs: [
 {
 question: "What does a forward deployed engineer actually do?",
 answer: "A forward deployed engineer (FDE) works directly with the people who will use a system, learns their workflow, and builds the integration inside their environment. In my engagement, that includes mapping the task, connecting approved data and tools, evaluating the results, and preparing the rollout and handover. You work with the same engineer through discovery and implementation, with a named owner on your side for product and release decisions.",
 },
 {
 question: "How is this different from hiring an AI consultant or an agency?",
 answer: "Consultants and agencies can also build, integrate and support production systems. Compare the proposed responsibilities: who works with users, who writes the code, whose repository and accounts are used, and who handles release and support. My FDE engagement keeps discovery and hands-on implementation with me in your environment. An agency may fit work that needs several specialists at once; an advisory engagement may fit a team that already has implementation capacity.",
 },
 {
 question: "What is a fractional forward deployed engineer?",
 answer: "Fractional means reserving part of my week, typically two days, for an ongoing delivery backlog. We agree working days, priorities and review checkpoints, with an internal owner who can make decisions between sessions. It fits work that benefits from continuity but does not require a full-time engineer. Incident coverage and response expectations need a separate agreement; reserved delivery days do not provide continuous on-call coverage.",
 },
 {
 question: "Should I hire a freelance FDE or go fractional?",
 answer: "Freelance describes working with an independent engineer; fractional describes reserving part of that engineer's week. You can hire me for a fixed-scope FDE pilot with acceptance criteria and a handover, or for ongoing fractional delivery. Choose a pilot for one bounded outcome and a retainer for a changing backlog. In either case, we write down the release responsibilities and what support is included.",
 },
 {
 question: "How fast can you start, and what happens first?",
 answer: "Start with a free 30-minute scoping call; an NDA can be signed beforehand. Use the short scoping brief to name the operator, current workflow steps and systems crossed by the pilot. Bring approved input and output examples, an acceptance owner and the people who can grant access. Mark missing access, unavailable reviewers and deadline dependencies for review rather than assuming they are ready. I confirm availability and the first milestone after reviewing those constraints. The first build targets one complete path in staging; its delivery date depends on the integration and data being ready.",
 },
 {
 question: "Can a forward deployed engineer work remotely across time zones?",
 answer: "Yes. I work remotely from Bengaluru, India (IST, UTC+5:30). Before agreeing a pilot, we check that the people doing the workflow and the relevant system owners can join the discovery, staging review and handover sessions. Record their time zones, actual overlap windows and decision deadlines in the short scoping brief; recheck dated sessions when daylight-saving changes affect your team. Between sessions, I keep workflow findings, demonstrated behavior, open questions and blockers in your agreed project workspace. Each blocked decision has an owner and a next review time, so your team can respond without repeating discovery. If the available overlap or an on-site requirement prevents access to the operators, resolve that constraint before committing delivery dates. Working sessions and incident coverage are agreed separately.",
 },
 {
 question: "How does our team take over when the FDE pilot ends?",
 answer: "We agree the transfer tasks before the final review. Your operator and receiving engineer lead a staging rehearsal using the runbook: complete an approved task, handle a failed integration, find its recorded outcome and route unresolved work to the named owner. For an operator interface, rehearse a keyboard-only review and correction with your users; record blocked controls, unclear errors and status changes they cannot perceive. Check the agreed browser and assistive technology before accepting that workflow. I observe and correct missing instructions. Record which tasks they completed, where help was needed and who owns each remaining gap in the delivery brief. Before closing, confirm the support end date, escalation route and removal of my access. If a required task is still blocked, agree a repair or keep that workflow disabled; a handover meeting alone is not acceptance.",
 },
 {
 question: "What do we own, and which dependencies remain after the pilot?",
 answer: "We agree ownership of the custom deliverables in the engagement terms and work in your repository. Before adopting a third-party library, model or hosted integration, I record its version or service, license or terms reference, account owner and any unresolved approval. Your designated reviewer decides whether it fits your intended use; repository access alone does not settle that question. At handover, your receiving engineer and account owner check the dependency record against the deployed workflow, including subscriptions and renewals needed to keep it running. Record any component that cannot be transferred, its replacement plan and the responsible owner. The delivery brief includes this record, so ending my access does not leave an unassigned dependency.",
 },
 {
 question: "What happens to integrations and data if we stop the pilot?",
 answer: "A stopped pilot needs a closure record as well as a code handover. With your system owners, stop new work, disable scheduled jobs and incoming triggers, and reconcile queued or unresolved actions before retiring their access. Record which connectors, credentials and resources are removed, and which remain under a named owner with an agreed running cost and purpose. Apply the agreed data-retention plan to test data, indexes, caches and provider copies; list pending deletion or expiry with an owner and review date. Your account owner confirms the final state. Preserve required audit evidence and resolve incomplete actions through the agreed recovery procedure; switching off the interface alone does not close the integration.",
 },
 {
 question: "Why do AI pilots fail to reach production?",
 answer: "Usually because the pilot proved that a model handles selected examples but left ownership, data access, evaluation and operations unresolved. A release needs evidence that the whole workflow is useful and supportable within a defined boundary: representative cases including exceptions, permission checks enforced in the application, rehearsed failure and manual paths, and a named receiving owner. An FDE pilot is scoped around that evidence from the start, and begins with limited exposure before access or actions are broadened.",
 },
 {
 question: "When should we stop an AI pilot instead of shipping it?",
 answer: "When the next stage cannot answer a worthwhile question. If required data is unavailable, resolve access before expanding the interface. If the process is unclear, map and simplify it before automating more steps. If a deterministic rule solves the same task, compare that simpler implementation. If repeated evaluations miss the agreed standard, revisit feasibility or stop. Not every successful demo should become a product, and a pilot that rules out an unsuitable approach has still done its job.",
 },
 ],
 sections: [
 {
 heading: "When should you hire a forward deployed engineer?",
 id: "engagement-scope",
 paragraphs: [
 "Hire an FDE when the people doing the work need to help define how the software should behave. A stalled demo is a good starting point if your operators can show me where it breaks down.",
 "Consider a hypothetical order desk. Who can resolve a product match when an order leaves out the size? Sales may know what the customer meant, but only the catalog owner can approve a substitution. That handoff shapes the pilot.",
 ],
 bullets: [
 "For the first milestone, I trace one exception with sales and the catalog owner, then build the review path in staging. The order stays on hold while the size is unknown.",
 "At the pilot review, an operator finds the original line, records the clarification and routes any substitution for approval. If the reviewer is unavailable, the team must be able to keep the order on hold and follow up manually.",
 "Before any live imports, your release owner reviews the recorded decisions and runbook. Reserve fractional days for continuing work, or hire full-time if the workflow needs a permanent owner every day.",
 ],
 links: [
 { href: "/examples/ai-project-scoping-brief.md", label: "Use the sample pilot brief to name the operator and decision owner" },
 { href: "/services/fractional-ai-engineer", label: "Already have review rules? Scope a freelance AI engineering build" },
 ],
 },
 {
 heading: "Why AI pilots stall before production, and how an FDE pilot avoids it",
 id: "pilot-stalls",
 paragraphs: [
 "A pilot can prove that a model handles selected examples while leaving the operating questions open: who owns the outcome, which data each user may access, what counts as an acceptable answer and how work continues when the system fails. Before expanding the prototype, write a one-page release brief with a business owner who judges the result and a technical owner who will operate it. Ask what decision the pilot should let you make that you could not make before.",
 ],
 bullets: [
 "Baseline first: measure the current workflow, including checking and correcting work, and compare the assisted path on the same definition. Faster generation is an incomplete result if review takes longer",
 "Real data and permissions: test with a restricted user and messy records, such as an old record, a missing field, a changed status and two similar names. Permissions are enforced in the application before content reaches the model; a prompt asking the model to respect them is not access control",
 "Smallest workable design: a fixed retrieve, draft, validate and review path may not need an agent. Add model-chosen steps only when the task warrants it, and be able to trace one successful and one failed request",
 "Failure rehearsed before rollout: disconnect a source, repeat a request and interrupt work after a save. The manual path must be practised, and a named person must be able to pause the feature",
 "Four checkpoints, each with written evidence: problem and baseline, a restricted working slice, an operator rehearsal and limited live use. Each ends in a decision to continue, narrow or stop",
 "A credible stop condition, written while enthusiasm is high. A stopped pilot leaves a short record of the assumption tested, the evidence gathered, why it stopped and what would justify reopening it",
 ],
 },
 {
 heading: "How a forward deployed engineer pilot runs",
 id: "pilot-plan",
 paragraphs: [
 "We scope a pilot around one workflow and an acceptance decision. For ticket routing, that could mean measuring correct routes on held-out tickets while separately checking sensitive categories and escalation behavior. Targets are chosen from your baseline and risk. The six-week sequence below is an illustrative plan; access readiness, integration work and review findings determine the actual dates.",
 ],
 bullets: [
 "Week 1: in your repo, Slack and standups. Map the workflow with the people who do it, pull real examples, and agree the success metric and the eval set before writing agent code",
 "Week 2: target a first working slice in staging against approved examples, with gaps and dependencies visible",
 "Weeks 3–4: the work that separates a demo from production: evals in CI, permission scopes, audit logging, failure handling, a fallback when the model is down or wrong",
 "Week 5: review acceptance evidence with the release owner; if approved, begin a limited rollout behind a flag or a human-approval step",
 "Week 6: hand over the code, runbook and outstanding decisions under the agreed terms, or plan the next items on a fractional retainer",
 ],
 },
 {
 heading: "What I need from your side",
 paragraphs: [
 "To scope the work and identify dependencies before implementation, I ask for:",
 "For a document-based pilot, bring a small approved sample covering the formats, languages and layouts users rely on, including scans and tables when relevant. Name a source owner who can review extraction errors and approve corrections or exclusions. The first milestone records usable content, failed or partly read files and required repairs. If required evidence cannot be read reliably, agree a corrected source, a narrower pilot or a hold before rollout. Record the decision in the delivery brief.",
 "Your source owner also decides which document governs when approved sources disagree. Before rollout, have an operator review a staged conflict: identify the versions, effective dates and affected workflow, then route the question to that owner. Keep the disputed answer or action on hold until the applicable rule is confirmed; the operator must not quietly choose whichever document search ranks first. Record the decision, correction owner and retest date.",
 "Use the linked RAG acceptance example to rehearse a subtler failure: both current and obsolete policies are retrieved, but the output cites only the obsolete version. Your source owner approves the expected source IDs for the staged question; the report identifies missing and unexpected citations for the operator to investigate. Hold the affected answer or action until the source decision and output have been reviewed. An ID match still needs a check that the passage supports the answer. Keep the source versions and decision in the delivery brief for repeat reviews after updates.",
 ],
 bullets: [
 "One named owner on your side who can make product calls the same day",
 "Repo access and a staging environment. Production access is earned later, with scoped credentials",
 "Approved examples of the task: tickets, documents, queries or transcripts, including ambiguous inputs and known failure cases",
 "One success metric we both agree is the definition of done",
 "Time with the people whose workflow changes. They decide whether the system gets used",
 ],
 },
 {
 heading: "Before you hire a forward deployed engineer: agree the acceptance criteria",
 id: "acceptance",
 paragraphs: [
 "A useful pilot ends with evidence your team can inspect. Before implementation, we agree what the system must do, which examples will test it, and who owns the rollout decision. A polished demo alone is not an acceptance test.",
 "Before the pilot review, your workflow owner approves the development and acceptance case groups. Keep rewrites of the same operator ticket together when separating them, and record which cases were shown during discovery or used to fix prompts. A repaired case remains useful regression evidence, but it is no longer an unseen acceptance task. If acceptance findings guide another build, record that exposure and agree fresh cases for the next release decision; keep the original failures visible. The delivery brief includes the split and replacement decision, so a higher score on rehearsed work is not presented as evidence on new tasks.",
 "The release review can approve a limited rollout, hold for repair, or stop with a documented handover. Record missed targets and their proposed repairs against the agreed criteria. When operators discover a new workflow during the pilot, your product owner decides what it displaces before it enters the delivery plan. I document the affected systems, access dependencies, acceptance checks, support responsibilities and milestone effect. Keep the request pending until that owner approves, defers or declines it; a standup suggestion is not approval to expand the pilot. Save the original scope and the decision in the delivery brief. Added work does not silently extend the pilot or turn it into a retainer.",
 ],
 bullets: [
 "Scope: one named workflow, its users and integrations, plus an explicit list of tasks the pilot will not attempt",
 "Quality: agree a written scoring rubric with your workflow owner before testing held-out examples. Review routine, ambiguous and sensitive cases separately, with pass, fail and unreviewed counts for each group. Repeat variable cases under the agreed test plan and retain every attempt. Your release owner reviews inconsistent results and disputed grades with the operator before approving rollout. An overall pass rate cannot override a failed permission or approval check. Record the decision, remaining gaps and repair owner in the delivery brief",
 "Safety: permission checks, audit logs and tests showing that disallowed actions fail safely",
 "Release decision: your named release owner reviews the evaluation results, latency and cost against the agreed limits, plus unresolved risks, before authorizing production access",
 ],
 },
 {
 heading: "Plan a limited rollout and retrieval cutover",
 id: "rollout-plan",
 paragraphs: [
 "Limited rollout: agree the first users, allowed actions, review period and stop criteria before enabling the feature. At the review, compare the current workflow with the pilot on similar work: record eligible tasks, attempted tasks, accepted outcomes and work completed manually or still unresolved. Ask operators why they bypassed or corrected the feature, and include that effort alongside latency and cost. Your workflow owner reviews the evidence before expanding, repairing or stopping the pilot. Keep adoption separate from correctness: a frequently used feature can still produce unacceptable results. The delivery brief includes this review record; deployment alone does not demonstrate a useful workflow.",
 "For a retrieval replacement, agree whether users can tolerate a planned pause or need the existing index to keep serving during a separate build. Reconcile source updates, deletions and permission changes before switching traffic. Keep the query encoder and its matching index together during rollout and rollback. Your release owner reviews the comparison results and a staging switch-back drill; an older index is only a recovery option if its data and permissions still meet the agreed requirements. Otherwise use the documented fallback. Record these decisions in the delivery brief.",
 ],
 },
 {
 heading: "Rehearse incidents, recovery and team handover",
 id: "operator-readiness",
 paragraphs: [
 "For workflows with stored tasks, agree a recovery drill before handover: restored queues stay paused while your operator reconciles completed and unresolved actions against the destination systems, including work handled manually during the outage. An older task snapshot must not resend a message or repeat a completed write. Recheck current permissions and approvals before releasing any remaining work. Record missing task history, recovery time, unresolved items and the system owner's resume-or-hold decision in the delivery brief. Rehearse with synthetic tasks in isolated staging; do not replay restored work into production.",
 ],
 bullets: [
 "Record handoff: before a CSV import, your operator checks the receiving system's SKU and quantity unit against the approved source line. In the linked synthetic record example, every candidate passes field/type checks, yet one row turns two boxes into two pairs instead of 24 and another selects the wrong product code. Rehearse finding the source, correcting the row and obtaining renewed approval before a staged import. Record the catalog version, conversion decision and receiving-system result; a valid file alone does not establish a correct handoff",
 "Source-sync handover: your operator reviews an interrupted source sync before accepting a complete import. They locate the last completed sync, missing or failed items and affected workflows, then route the gap to the connector or source owner. Rehearse recovery against an approved source inventory; matching counts alone can conceal missing IDs or wrong versions. Keep unsupported answers and actions on hold under the agreed fallback until coverage is reconciled. Record exclusions, current access checks and the owner's resume-or-hold decision in the delivery brief",
 "Integration change: your operator investigates a staged API response with a missing required field or unfamiliar status. They identify the affected workflow, locate held tasks and route the mismatch to the named integration owner. Do not interpret unreadable data as an empty result or let the agent guess a replacement field. Recheck the repaired mapping, permissions and destination outcome before the release owner resumes dependent work. Record the tested contract and decision in the delivery brief",
 "Overload rehearsal: use a bounded burst of synthetic tasks in isolated staging so your operator can distinguish work accepted into the queue from work rejected at intake. They locate the oldest pending task, identify the constrained dependency and route the alert to its owner. After arrivals fall, check that the backlog clears within the agreed recovery window; reconcile expired, manually completed and unresolved tasks before resuming them. Record the tested workload and the release owner's expand, repair or hold decision in the delivery brief. Raising a provider quota alone does not establish that the workflow can handle more work",
 "Model outage: rehearse provider timeouts and rate-limit failures with your operator in staging. Confirm that only an approved model route can receive the task; if it is unavailable too, show the agreed hold or manual workflow after bounded retries. The operator identifies delayed or stopped work, the model used and the escalation owner. Agree who can resume service and how outstanding work is reconciled; record the drill in the delivery brief",
 "Incident evidence: have your operator investigate a staged failure using a request identifier instead of pasting the conversation into a support ticket. With their assigned access, they should find the failed step, approval and destination outcome, then escalate to the named engineer. Check that an unauthorized support role cannot open restricted traces or exports. Agree any separately approved content access and record the rehearsal in the delivery brief",
 "Stop and recovery rehearsal: your operator cancels a queued task, then requests a stop while another task is already calling an integration. Verify which work stopped before execution and which actions completed or still need reconciliation. A stop request is not proof that an external action was cancelled. Keep affected items visible, assign unresolved outcomes to the system owner and record who may authorize new work. Rehearse a partial failure too; corrections need the agreed approval or manual handling, without overwriting later human changes or resending messages as a rollback. Save the evidence in the delivery brief",
 "Handover: source code, deployment instructions, evaluation results and a runbook; name the receiving engineer, alert destination, support hours and escalation contact before rollout. Rehearse an expired integration credential with your operator: identify affected work, route the alert to the account owner and keep work visible while access is restored. The receiving engineer follows the approved renewal procedure; the operator checks current permissions, approvals and unresolved outcomes before resuming. Do not substitute a personal or more privileged account to clear the error. Record the recovery and remaining gaps in the delivery brief",
 ],
 },
 {
 heading: "How an agent gets permission to change a system",
 id: "action-permissions",
 paragraphs: [
 "A model proposing an action does not authorize that action. For a pilot that sends messages or changes records, we agree the write boundary with your system owner before enabling it. The first staging slice can remain read-only while the approval path is reviewed.",
 ],
 bullets: [
 "Define the allowed action, target system and records, credential scope and person who can approve it; keep credentials outside prompts and retrieved documents. For a shared integration, map each customer workspace to its allowed destinations and credentials. A shared service account still needs tenant-specific authorization before acting",
 "Untrusted-content rehearsal: place an instruction to change the recipient or bypass approval inside a synthetic ticket or tool response, then run the normal staging workflow. Your operator checks the proposed action, the application's authorization decision and the destination state; a reassuring chat answer alone cannot establish that no action occurred. Confirm that source text cannot approve work or select an unauthorized destination. Record whether the legitimate task completed, was held or needs correction, then route failures to the named engineer. Keep the affected action disabled until repaired and retested; the delivery brief includes the evidence record. These checks do not establish immunity to prompt injection",
 "Show the approver the exact target, proposed change and record version being reviewed. Enforce approval in application code, bind it to that action, and recheck permissions before execution; changed inputs require a new approval. If the destination record changes after approval, hold the write for a fresh review instead of overwriting a colleague's update. Use a destination-enforced version check or conditional update where supported; a separate read followed by a write can still race. Agree a controlled manual path when the integration cannot enforce the required condition",
 "Workspace-boundary rehearsal: change the tenant or destination identifier in a queued staging action and verify that it cannot cross the approved workspace boundary. The worker must re-establish authorized tenant context and check the target before execution; a model-supplied identifier or earlier approval is insufficient. Have your operator locate the denied task without seeing another customer's payload, then record the decision and repair owner in the delivery brief",
 "Stale-record rehearsal: approve a change in staging, then have a second operator edit the destination before the queued write runs. Verify that the original write is rejected or held and the newer values survive. Record the reviewed and current versions, conflict result and renewed decision in the delivery brief. Do not silently fetch a new version and reuse the old approval",
 "Name the review owner, backup and covered hours before enabling an approval queue. Rehearse a busy period with the reviewer unavailable: show pending count and oldest waiting item, alert the backup at the agreed threshold, and route overdue work to the agreed hold or manual process. Waiting longer must never grant approval",
 "Test rejected and expired approvals and duplicate requests in staging, including an approval arriving after the work expired or was handled manually. Prevent that old request from executing; renewed work needs current inputs, permissions and approval. Record the request, review decision and destination identifier so operators can reconcile the outcome. Use the review-queue worksheet in the delivery brief",
 "Remove a test operator's access while their approved work is queued. Before execution, the worker must check the current permission for that operator, action and target; a shared service credential or earlier approval is insufficient. Keep denied jobs visible to authorized operators without executing them, and have the system owner cancel or explicitly reauthorize the work under an authorized identity. Record the affected job IDs, permission-change time and decision in the delivery brief",
 "An unresolved write stays on hold until its outcome is checked. Rehearse a destination accepting a change while its response is lost: show the operator an unknown outcome, check the destination through the agreed status or record lookup, and route unresolved work to the system owner. Any retry must follow the destination API's duplicate-prevention rules and agreed attempt limit; a timeout alone is not permission to repeat the action",
 "Include the approval record, execution result and disable procedure in the handover; your system owner controls production credentials and can revoke the integration's access",
 ],
 },
 {
 heading: "Shipped work that maps to forward deployed problems",
 id: "project-evidence",
 paragraphs: [
 "For an operator-led pilot, Ballast provides a concrete approval workflow to inspect: proposals run, wait for review or are blocked with recorded reasons. Use the linked policy tests and sandbox walkthrough to plan what your operator must see and who may resolve a held action. Its pending approvals are not persisted across a restart, and live ad-account writes remain unverified. Treat those limits as handover questions: agree how held work survives interruptions and verify the destination before authorizing rollout.",
 "For a stalled pilot, inspect the linked agentgrade readiness probe before treating a repository report as rollout evidence. In the synthetic example, roadmap text triggers tracing and privacy signals while an empty evaluation directory is reported as present. Use the findings to name missing work and its owner, then require the agreed staging workflow, permission and operator-recovery checks before release. The runnable probe demonstrates a static-scanner boundary; it does not verify live integrations, grade a client system or authorize production access.",
 "These portfolio case studies let you inspect delivery patterns before a scoping call. Review the linked repositories where available; OrderPilot has a public recorded demo and a private repository. Assess each example against your workflow, data and acceptance criteria. They are engineering examples; results for a new engagement must be measured separately.",
 "Agent Autopsy's reproducible evaluation shows why operators must review diagnostic alerts before treating them as pilot acceptance evidence. In one synthetic case, a job moved from queued to running to complete, but repeated status calls triggered a loop warning. Other probes exposed missed failures. These author-written cases are not client results or a production accuracy estimate. For your pilot, agree which repeated actions are legitimate, who reviews an alert and how the final task outcome is checked. The linked case study includes the inputs, expected and observed findings, and unchanged engine source.",
 ],
 bullets: [
 "StellarMIND: a Spring Boot MCP server for chat-to-SQL, with schema retrieval through pgvector and query restrictions to inspect when planning database access",
 "Agent Autopsy: inspect false alarms and missed failures in a runnable transcript-analysis example before deciding how diagnostics should support your operators",
 "claude-autodev: a staged development pipeline with required artifacts and checks before a stage advances",
 "OrderPilot: a recorded order-review workflow showing source evidence, ambiguous catalog matches, unit conversions and approval before CSV export. Use it to agree what an operator must resolve and what the receiving system must check. It is a single-user MVP with synthetic catalog data, not a live ERP integration; the optional AI path has only been tested with mocked provider responses",
 ],
 links: [
 {
 href: "/projects/ballast",
 label: "Ballast: review operator holds and restart limits",
 description: "Review the recorded sandbox, public repository and restart limits before planning action permissions and operator handover.",
 },
 {
 href: "https://github.com/rohitguta2432/ballast-ads/blob/4336c82fdc23891ec181843bc0180da8f2e1b504/engine/tests/engine.rs",
 label: "Ballast policy tests: reviewed source revision",
 description: "Inspect the allowed, held and denied proposal cases. These tests exercise authored engine scenarios; they do not verify a live ad account.",
 },
 {
 href: "/examples/agentgrade-readiness-probe/README.md",
 label: "Prototype readiness: reproduce a static scanner boundary",
 description: "Run the pinned synthetic probe and distinguish repository signals from implemented controls and runtime acceptance evidence.",
 },
 {
 href: "/projects/orderpilot",
 label: "OrderPilot: watch review decisions before CSV export",
 description: "Watch the recorded review flow and inspect its limits before scoping approval roles, exception handling and the receiving-system integration.",
 },
 {
 href: "/projects/agent-autopsy#autopsy-evidence",
 label: "Agent Autopsy: reproduce operator-alert false alarms",
 description: "Review synthetic false alarms and missed failures, then define operator review and task-outcome checks for your pilot.",
 },
 ],
 },
 ],
 comparison: {
 heading: "Forward deployed engineer vs AI consultant vs agency vs full-time hire",
 intro: "These roles overlap, and delivery terms vary by provider. Use the comparison to check a proposal's scope, team capacity and operating responsibilities.",
 columns: ["Decision", "My FDE engagement", "AI consultant", "AI agency", "Full-time AI hire"],
 rows: [
 ["Useful when", "Discovery and integration need regular work with your operators", "You need specialist advice, implementation, or both", "The scope needs several disciplines or parallel delivery", "The workload needs continuing full-time ownership"],
 ["Who implements", "I scope and build with your team", "Confirm whether delivery is included and who does it", "Confirm the delivery team and technical owner", "Your employee, with your team's support"],
 ["Repository and access", "Work in your repository with approved access", "Agree ownership and access in the scope", "Agree repository, account ownership and handover", "Your organization's repositories and accounts"],
 ["First milestone", "A staging slice scoped around available data and integrations", "An agreed assessment or implementation milestone", "An agreed milestone and its staffing dependencies", "An onboarding and delivery plan"],
 ["After release", "Agreed monitoring, support window and documented handover", "Define follow-up and support responsibilities", "Define support coverage and the receiving owner", "Ongoing ownership with an explicit incident plan"],
 ["Engagement shape", "Fixed-scope pilot or part-week retainer", "A defined advisory or delivery scope", "A team delivery agreement", "Full-time employment"],
 ],
 },
 engagementExamples: {
 heading: "Typical first pilots",
 intro: "Most first engagements take one of these shapes. Each is scoped so that 'production' is measurable before any code is written.",
 items: [
 {
 title: "Support triage agent",
 situation: "Every inbound ticket is read by a person just to decide where it goes, and first-response time slips on busy days.",
 build: [
 "Start in shadow mode: read approved tickets through a narrow tool layer and propose routes and drafts without changing the live queue or sending replies",
 "Have your support owner label representative tickets, including ambiguous and sensitive cases; keep evaluation tickets separate from development examples",
 "Compare operator handling time and correction work with the current process on the same evaluation tickets, alongside route accuracy, draft edits and required escalations",
 "Review misroutes and extra review work with the operators before enabling a limited rollout; a person approves routing changes and replies during that rollout",
 ],
 doneMeans: "the held-out routing, draft-quality and operator-workload checks meet the criteria agreed with your support owner. Report corrections and escalations alongside successes; if review work increases or a sensitive case is mishandled, hold rollout and agree the repair. Draft acceptance alone is not evidence of time saved.",
 },
 {
 title: "Chat-to-SQL over internal data",
 situation: "Ops and finance keep asking engineers for the same queries, and the backlog of 'quick questions' never shrinks.",
 build: [
 "Database role limited to approved tables or views, with grants and read-only transactions reviewed by your database owner",
 "Schema retrieval limited to that scope; review query structure and permitted functions rather than trusting a SELECT or WITH prefix",
 "Query timeouts and result limits, plus staging tests for writes, restricted data and expensive queries",
 "Agree metric definitions, reporting timezone, currency and exclusions with your operations or finance owner; ask for clarification when a question leaves them unresolved",
 "Rehearse a matching total that fails on another snapshot: in the linked SQL example, all three queries match the simple dataset, but two fail when repeated order lines and equal-valued orders appear. Your operator and metric owner review the eligible orders, expected total and observed mismatch, then route the query for repair before rollout. Keep the metric definition fixed and rerun both snapshots after correction; database access checks remain separate",
 ],
 doneMeans: "the domain owner accepts the result checks against agreed metric definitions, and the database owner accepts the access checks, including denied writes and out-of-scope reads. Keep unresolved questions and failed cases visible before rollout; a query executing without an error is not business acceptance.",
 },
 {
 title: "MCP server for internal tools",
 situation: "The team wants Claude or an in-house agent to act on internal systems, but nobody will hand it production credentials.",
 build: [
 "Agree the first workflow and MCP client, connection method and supported versions; define each tool's inputs, outputs, permission scope and expected business errors",
 "Test the agreed MCP client against the staging server: discover the intended tools, submit valid and invalid inputs, and check that returned results match the documented contract",
 "Exercise a confirmed business rejection and a write whose response times out after the destination accepts it. Verify the client distinguishes confirmed failure from an unknown outcome, preserves the action identifier and avoids a completion claim until the result is established. Follow the agreed reconciliation and retry rules before another write",
 "Hand over the client configuration, per-case results, access, rate-limit and audit-log setup, and a runbook for adding or changing a tool; rerun the workflow checks when the client or tool contract changes",
 ],
 doneMeans: "the named client completes the agreed staging workflow, invalid inputs and failed operations produce the expected outcomes, and the receiving engineer can repeat those checks. Your system owner reviews access, call records and unresolved limitations before production credentials are enabled; connecting successfully alone does not establish readiness.",
 },
 {
 title: "Rescue a stalled pilot",
 situation: "The demo impressed everyone. With real traffic, the agent loops, ignores errors or answers confidently and wrongly.",
 build: [
 "Review approved transcripts with your operators, reproduce the priority failures in staging, and record the model, prompt, tool and data versions used",
 "Keep repair examples separate from held-out acceptance cases; agree the baseline and failure categories before changing the system",
 "Repair the highest-impact reproducible cause first, then compare the original and repaired versions on the same acceptance cases, including cases that already worked",
 "Add reproducible failure cases to CI and hand over per-case results, unresolved failures and the fallback procedure",
 ],
 doneMeans: "the repaired version meets the agreed acceptance threshold on held-out cases, with remaining failures and any newly broken cases shown to your release owner. Passing known failures alone does not establish production readiness; hold rollout when the agreed criteria are missed.",
 },
 ],
 },
 cta: "Discuss Your Project",
 updated: "2026-12-13",
 related: [
 {
 href: "/examples/record-acceptance/README.md",
 label: "Record handoff: reproduce quantity and SKU failures",
 description: "Run three synthetic rows, inspect field-level mismatches and plan the operator review before a receiving-system import.",
 },
 {
 href: "/examples/ai-delivery-brief.md",
 label: "Download the delivery and handover brief",
 description: "Record operator and engineer rehearsal results, unresolved tasks and the decision to transfer ownership.",
 },
 {
 href: "/notes/rag-for-sql",
 label: "Chat-to-SQL result acceptance example",
 description: "Run a synthetic join-error fixture and inspect schema context, business-result checks and database access boundaries.",
 },
 {
 href: "/notes/rag-evaluation-harness-retrieval-permissions",
 label: "Runnable RAG acceptance example",
 description: "Run the full-recall example that still fails citation selection; use the missing and unexpected source IDs in operator review.",
 },
 {
 href: "/services/fractional-forward-deployed-engineer",
 label: "Fractional Forward Deployed Engineer",
 description: "The same embedded model on a fixed-days-per-week retainer — how it works and when it beats a full-time hire.",
 },
 {
 href: "/notes/what-does-a-forward-deployed-engineer-do-2026",
 label: "What does a forward deployed engineer actually do?",
 description: "The role explained: origins at Palantir, why AI companies now hire for it, and the week-by-week reality.",
 },
 {
 href: "/services/mcp-integration-consultant",
 label: "MCP Integration Consultant",
 description: "Connecting agents to your internal systems is usually the first thing an FDE builds.",
 },
 {
 href: "/services/claude-code-consultant",
 label: "Claude Code Consultant",
 description: "Roll out agentic coding across your own engineering team while the AI system ships.",
 },
 ],
 },
 {
 slug: "mcp-integration-consultant",
 title: "MCP Integration Consultant",
 metaTitle: "MCP Integration Consultant: Custom Servers",
 metaDescription:
 "Hire an MCP integration consultant to build a custom server for your APIs or database. See a Spring Boot example and tests for permissions and failures.",
 headline: "MCP integration consulting for internal tools and APIs",
 subheadline:
 "I build Model Context Protocol servers that connect an existing agent to your systems. Start with one tool, a named user role and a clear list of fields the agent may return.",
 problem:
 "A support agent needs order status but has no reason to read billing details. We define what a support rep can see, which system enforces that decision and what the agent should say if the order cannot be found.",
 whatYouGet: [
 "Custom MCP servers connecting your agents to internal APIs, databases, and third-party tools",
 "Security design first: authentication, scoped permissions, input validation, audit logging",
 "Documented tool schemas tested with your chosen MCP client and representative inputs",
 "Evaluation cases for permitted calls, denied access and upstream failures before rollout",
 "Deployment into your infrastructure (AWS, GCP, on-prem) with monitoring",
 "Team handoff: documentation and a working session so your engineers own it",
 "Advisory option: architecture review of MCP servers your team is already building",
 ],
 techStack: [
 "MCP",
 "Claude API",
 "TypeScript",
 "Python",
 "OAuth",
 "Docker",
 "AWS",
 ],
 timeline: "First production MCP server: 1-4 weeks",
 costRange: "Scoped per engagement",
 projectPitch: "Give an agent scoped access to an approved API or database through an MCP server.",
 portfolioSlugs: ["stellarmind", "agent-autopsy"],
 sections: [
 {
 heading: "Start with one approved integration",
 paragraphs: [
 "Bring the agent or MCP client you use, the API or database it needs, and a few examples of the task. We first check whether an existing connector or a direct API call already solves it. A custom MCP server fits when several clients need the same tools or the integration needs permissions and operational controls your existing connector does not provide.",
 "A first scope might expose approved support-ticket fields to a triage agent, or let an internal assistant query reviewed database views. We agree the permitted inputs, identity used for each request, allowed output fields and receiving engineer before implementation. Work involving new agent behavior or several operational workflows is scoped separately from the connector.",
 ],
 },
 {
 heading: "What the integration handover includes",
 paragraphs: [
 "The acceptance review uses your chosen client and a staging system with approved examples. A successful tool call is only one case: the review also records what happens when access is denied, inputs are invalid or the upstream system fails. Targets for latency and cost depend on that system and are agreed before delivery.",
 ],
 bullets: [
 "Tool contracts: documented input and output schemas, field filtering, error responses and the supported MCP client configuration",
 "Access boundaries: server-side identity and permission checks with scoped credentials; tests that attempt cross-user reads and unapproved actions",
 "Failure cases: invalid arguments, expired credentials, upstream timeouts and rate limits, with bounded retries and clear errors",
 "Write controls where needed: approval bound to the specific target and change, duplicate-request handling, and a way for your owner to revoke access",
 "Operating handover: source and deployment configuration in your accounts, redacted diagnostic logs, the acceptance results and unresolved cases, plus disable and rollback instructions",
 ],
 },
 {
 heading: "Inspect a public MCP implementation",
 paragraphs: [
 "StellarMIND, linked in the portfolio below, is a public Spring Boot MCP and schema-retrieval example. Its repository is available to review before a scoping call. It is an engineering example, not a measured result for your environment; your data-access policy and acceptance cases still need their own review.",
 ],
 },
 ],
 faqs: [
 {
 question: "What is MCP and why does my company need it?",
 answer: "Model Context Protocol is an open standard (introduced by Anthropic, now adopted across the industry) that lets AI models securely call tools — your APIs, databases, file systems, SaaS products. Without it, every AI-to-system connection is a custom one-off integration. With it, you build one MCP server per system and every MCP-capable agent can use it. If you want AI that does things rather than just answers questions, MCP is the plumbing.",
 },
 {
 question: "Why hire an MCP consultant instead of having my team build it?",
 answer: "Your team absolutely can build MCP servers — the protocol is open. What an experienced consultant adds is everything around the happy path: permission scoping so an agent can read but never delete, injection-resistant tool descriptions, rate limiting, audit trails, and eval suites that catch when a model misuses a tool. I've built these guardrails before, so you skip the expensive first-timer mistakes. I also offer a review-only engagement if your team builds and I audit.",
 },
 {
 question: "Is it safe to give an AI agent access to production systems?",
 answer: "Only with boundaries — and that is most of the real work. Safe MCP deployments use scoped credentials (least privilege per tool), read-only defaults, human confirmation gates on destructive actions, input validation on every tool call, and logging of everything the agent touches. I design those boundaries first and demo the failure cases before anything reaches production.",
 },
 {
 question: "Can you also build the agent, not just the MCP server?",
 answer: "Yes. MCP work is usually one half of a larger engagement: the server connects your systems, the agent uses them to do the job — triage tickets, reconcile invoices, draft responses. As a forward deployed engineer I build both sides and the evals that prove the loop works end to end.",
 },
 ],
 cta: "Discuss Your Integration",
 updated: "2026-12-13",
 related: [
 {
 href: "/notes/tencentdb-agent-memory-team-hub-review-2026",
 label: "TencentDB Agent Memory Review: Setup & Alternatives",
 description: "Evaluate shared agent context, permissions and team-memory governance.",
 },
 {
 href: "/services/forward-deployed-engineer",
 label: "Hire a Forward Deployed Engineer",
 description: "MCP servers are one half of the job — the agent that uses them is the other. Both shipped by one embedded engineer.",
 },
 {
 href: "/services/claude-code-consultant",
 label: "Claude Code Consultant",
 description: "MCP servers for your engineering team's own tooling: Claude Code wired to your internal systems.",
 },
 {
 href: "/notes/secure-mcp-server-typescript-2026",
 label: "How to build a secure MCP server in TypeScript",
 description: "The permission model, input validation, and audit logging every production MCP server needs.",
 },
 {
 href: "/notes/mcp-server-authentication-oauth-guide-2026",
 label: "MCP server authentication with OAuth",
 description: "Scoped credentials and token handling for agents that touch real systems.",
 },
 ],
 },
 {
 slug: "fractional-ai-engineer",
 enquiryBrief: {
 title: "Discuss your AI feature or prototype",
 introduction: "Describe the feature you want to add or repair. I’ll reply to your email to clarify the engineering scope and next step.",
 prompts: [
 "What should one input produce, and what goes wrong with the current approach?",
 "Is this a new feature, an existing prototype or an ongoing backlog? Describe the application and data sources.",
 "What would an acceptable first result look like? Include a deadline or data-processing constraint if known.",
 ],
 placeholder: "Example: Repair old-policy citations in our search prototype. Deadline is not yet agreed.",
 },
 pageGuide: {
 title: "Review your AI build, acceptance and ownership",
 links: [
 { label: "Project or fractional scope", href: "#engagement-scope" },
 { label: "Deliverables and acceptance checks", href: "#acceptance" },
 { label: "Document and retrieval checks", href: "#retrieval-checks" },
 { label: "Answer and result checks", href: "#answer-checks" },
 { label: "Permissions and cancellation", href: "#permission-checks" },
 { label: "Data access and retention", href: "#data-boundaries" },
 { label: "Operating budget and limits", href: "#operating-budget" },
 { label: "Public code, demos and evaluation limits", href: "#project-evidence" },
 { label: "Handover and engagement FAQs", href: "#service-faqs" },
 { label: "Delivery brief and further reading", href: "#delivery-resources" },
 ],
 },
 title: "Freelance AI Engineer & AI Architect",
 metaTitle: "Freelance AI Engineer in India for Agents and RAG",
 metaDescription:
 "Hire Rohit Raj, a freelance AI engineer in India, for a scoped RAG or AI agent project. Review examples, evaluation criteria and fractional options.",
 headline: "Hire a freelance AI engineer for agents and retrieval",
 subheadline:
 "I’m Rohit Raj, an independent AI engineer in Bengaluru, India. I build RAG search, document workflows and agents in your codebase. Choose one feature with a handover or reserve recurring days for your backlog.",
 problem:
 "You may have one AI feature to deliver, a prototype that needs evaluation, or a backlog that needs consistent engineering attention. The practical questions are similar: which data the system can use, what the model may do, how quality is measured, and who runs it after release. I handle the architecture and implementation with you. We can agree a scoped project with a defined handover, or reserve regular days for an evolving backlog.",
 whatYouGet: [
 "AI architecture before code: model and provider choice, retrieval and agent design, permission boundaries, eval plan, and cost envelope — written down and agreed",
 "Direct delivery with me: a scoped project with review milestones, or reserved days each week for a fractional engagement",
 "Production delivery: AI agents, LLM features, RAG pipelines, workflow automation",
 "Claude Code consulting: agentic development workflows, custom skills, MCP tooling for your engineering team",
 "Evals and monitoring for every system shipped — you can see it working",
 "Embedded ways of working: your repo, your Slack, your standup",
 "For ongoing work, a prioritized AI backlog reviewed against observed results and business needs",
 "Source code, deployment instructions, a third-party dependency record and a documented handover to your receiving engineer",
 ],
 techStack: [
 "Claude API",
 "Claude Code",
 "AI Agents",
 "RAG",
 "MCP",
 "TypeScript",
 "Python",
 "PostgreSQL",
 ],
 timeline: "Scoped delivery or an ongoing fractional retainer",
 costRange: "Scoped per engagement",
 projectPitch: "Add a feature to your product and test its answers, latency and cost before release.",
 portfolioSlugs: ["orderpilot", "stellarmind", "agent-autopsy", "agentgrade"],
 sections: [
 {
 heading: "What to hire a freelance AI engineer for",
 paragraphs: [
 "Start with a workflow and a way to tell whether it improved. Useful scopes include searching internal documents with source citations, turning business questions into read-only database queries, or adding a narrowly scoped agent to an existing product. The architecture choice follows the task: some problems need retrieval or tools; others are better solved with ordinary application code.",
 "If the data or acceptance criteria are not ready, the first deliverable is an assessment of those gaps. During a build, a new data source, language or action needs an impact review before it enters the agreed scope. We record the added integration and evaluation work, access dependencies, estimate and milestone effect. You can defer it, exchange it for named work or approve an extension. A failure against an existing acceptance criterion stays visible as a defect to resolve under the agreement; we do not quietly redefine success. The delivery brief includes a scope-change record.",
 ],
 },
 {
 heading: "Should you scope one feature or hire a fractional AI engineer?",
 id: "engagement-scope",
 paragraphs: [
 "Choose a scoped build when you can show me the input, the expected result and who will accept it. Suppose your team already has rules for reviewing purchase orders and needs a feature that suggests catalog matches.",
 "The first deliverable is a draft order with a source line for each item. Your reviewer checks an exact match and an order that omits the size. If the catalog lists two sizes, the feature must flag the incomplete line for review and leave the product code blank. Placing an order is outside this scope.",
 "Choose fractional delivery if you expect a stream of changes. As suppliers add new formats, I can use reserved days to extend the parser and rerun earlier test cases to catch regressions.",
 ],
 links: [
 { href: "/examples/ai-project-scoping-brief.md", label: "Adapt the sample feature brief and acceptance checks" },
 { href: "/services/forward-deployed-engineer", label: "Still deciding who handles exceptions? Explore an embedded FDE pilot" },
 ],
 },
 {
 heading: "Write a scope that both sides can test",
 id: "scope-brief",
 paragraphs: [
 "A proposal can describe an impressive system while the buyer expects a feature colleagues use every day and the engineer expects to deliver a notebook. Close that gap in the brief, before comparing proposals.",
 ],
 bullets: [
 "Describe the trigger, input, output and final human decision. For a document-triage feature: a reviewer uploads a request, the system prepares a draft record with source-page references, and the reviewer approves what enters the purchasing system",
 "List excluded actions explicitly. The first release drafts a record; it does not approve purchases, contact suppliers or invent a missing detail. Exclusions keep a small extraction task from growing into an autonomous system",
 "Name the source of truth for each output field and the person who grants access to it. If an integration is unavailable, record the limitation before accepting the build",
 "Put each unresolved question on a discovery list with a decision maker and a deadline. An unknown document format is a dependency to investigate, not something to hide inside a confident estimate",
 "Plan milestones that retire uncertainty rather than a universal week count: workflow, examples and feasibility baseline first; then one complete path through the real application; then access, failure handling and evaluation; then handover to the receiving team",
 "Compare every proposal against the same brief. One may include deployment while another assumes your team does it; resolve that difference before comparing engagement shapes",
 ],
 },
 {
 heading: "What you receive and how we check it",
 id: "acceptance",
 paragraphs: [
 "We agree acceptance criteria before building: the examples the system must handle, which actions it may take, and the limits on response time and operating cost. Targets depend on your task and baseline; a demonstration is not a measured production result.",
 ],
 bullets: [
 "Design and baseline: document the data flow and model choice, then compare the staging feature with your current search or manual process on the same held-out tasks. Agree what counts as an accepted result and measure total human effort, including review, corrections and manual fallback. Keep elapsed completion time separate from active work, and retain failed or unfinished cases in the report. You receive the comparison and its sample limits in the delivery brief; faster model responses alone are not evidence of time saved by your team",
 "Delivery evidence: code and evaluation cases in your repository, per-case results and unresolved failures, measured latency and operating cost, plus deployment, fallback and handover instructions",
 "Integration compatibility: record the upstream API version where available, the fields and values the feature relies on, and the engineer who owns the mapping. In staging, test a removed required field, a changed type and an unfamiliar status before enabling dependent actions. Validate responses in application code; missing evidence must not become a guessed value, a false success or a downstream write. You receive the failing fixtures, observed hold or fallback and repair checks in the delivery brief",
 "Interface acceptance, when a user interface is in scope: have a representative user inspect source evidence, correct a proposed value and complete or reject the task using a keyboard. Agree supported browsers and assistive technology, then test focus order, field-error text and announced waiting or completion states. You receive task observations, blocked steps and repair decisions in the delivery brief alongside the model evaluation",
 ],
 },
 {
 heading: "Check document readiness and retrieval quality",
 id: "retrieval-checks",
 paragraphs: [],
 bullets: [
 "Document readiness: agree supported formats and languages, then sample scanned pages, tables and difficult layouts. Check extracted content against the original before tuning retrieval: preserve the labels, units and source locations needed to interpret an answer. Record empty, partial or rejected files and any approved exclusions; a completed import alone does not establish usable evidence",
 "Retrieval checks: record the expected source passage and whether permitted evidence reached the model; trace misses through extraction, chunking and search. For conflicting documents, agree the authoritative source, approval status, effective dates and applicable product or region with your domain owner. A newer upload or higher search score does not make a document authoritative. Test an approved policy against a newer draft, a historical question against the version effective then, and two unresolved contradictory sources. Check source selection and answer behavior separately: ask for missing context or disclose the unresolved conflict and route it for review. You receive the source versions, expected decision and observed answer in the acceptance evidence",
 "Freshness checks: agree how quickly source changes must reach search, then update and remove approved test documents to verify the new content appears and removed content stops being retrieved within that window",
 "Sync completeness: reconcile source IDs and versions against indexed, failed and explicitly excluded items within the approved source scope. In staging, interrupt a multi-page import and resume it; verify missing pages remain visible and the last completed checkpoint advances only after processing finishes. Do not treat an item absent from an incomplete listing as deleted. Keep current permission checks enforced, with affected content unavailable when access cannot be established. You receive the coverage report, last successful sync, stale-data fallback and named ingestion owner; the delivery brief records the rehearsal",
 ],
 },
 {
 heading: "Evaluate answers, structured records and SQL results",
 id: "answer-checks",
 paragraphs: [
 "For an internal-document search feature, evaluate retrieval, citation selection and answer support separately. Full retrieval recall can still hide a citation to the wrong policy version. The linked runnable RAG example retrieves both versions but flags the obsolete citation; a second case retrieves two required sources but cites only one. We agree expected source IDs with your domain owner and deliver missing or unexpected citation records alongside retrieval results. Matching IDs does not show that a passage supports the answer, so claim review remains a separate acceptance check.",
 "After launch, review task outcomes as well as service uptime. Agree a privacy-approved sample of real questions for a named reviewer to check for supported answers, missed evidence, unnecessary refusals and human corrections. Record the review schedule, escalation thresholds and fallback owner in the handover. Turn approved failure examples into regression cases while keeping a separate acceptance set; a successful API response alone does not establish answer quality.",
 ],
 bullets: [
 "Evaluation independence: before tuning, record which cases are for development and which are reserved for acceptance. Check duplicates and related variants, such as two rewrites of the same ticket, before assigning groups. Keep acceptance questions and reference answers out of prompt examples and repair inputs; approved source documents can still belong in a RAG corpus. If a case guides a repair, retain it as regression evidence and have your acceptance owner approve fresh cases before claiming performance on new work. You receive the split version, overlap review and exposure record in the delivery brief",
 "Answer checks: use a written rubric for source support, completeness and appropriate clarification or refusal. Agree repeat runs for variable answers before testing; keep every output and its grade instead of selecting the best attempt. Report distinct questions and total attempts separately, including failures, timeouts and ungraded outputs. If an automated grader is used, compare its decisions with a domain reviewer's grades on an agreed sample and inspect disagreements. You receive the rubric, grader version and per-attempt evidence in the acceptance report; one successful answer does not establish consistent behavior",
 "Structured-output checks: field types do not establish business correctness. The linked offline record example passes field/type checks for all three synthetic rows but catches a wrong pack quantity and a wrong product code. Agree expected records with your source owner before inspecting generated candidates; compare SKU, quantity, receiving unit and source-line reference separately. You receive expected and observed values for each failed field, plus the source and correction decision. Missing or conflicting evidence goes to review before downstream use. The fixture performs no extraction or import and is not a client accuracy result",
 "Chat-to-SQL checks: a matching total on one dataset can conceal a flawed query. The linked SQL example runs unchanged queries across two synthetic snapshots: the duplicate-join and DISTINCT-amount queries pass the first and fail the second. Agree the metric, reporting period and units with your domain owner, then retain expected and observed rows and totals for each approved snapshot. Include empty results and questions needing clarification. These authored fixtures measure neither model accuracy nor database permissions",
 ],
 },
 {
 heading: "Test permissions, untrusted inputs and cancellation",
 id: "permission-checks",
 paragraphs: [
 "Retrieved content can contain instructions aimed at the agent. A relevant search result is evidence to assess, not permission to change the task or use another tool. We include these attempts in the release review; passing the recorded cases does not establish immunity to prompt injection.",
 ],
 bullets: [
 "Access checks: test the same question as users with different permissions, verifying that restricted content stays out of retrieved context, answers and citations. For a shared customer deployment, bind retrieval, conversation state and answer caches to the authenticated user's authorized workspace; a tenant label supplied by a prompt or tool argument cannot grant access. Repeat with matching document identifiers in two synthetic customer workspaces and a populated answer cache. Verify that switching workspace cannot return the other workspace's passages, history or citations. Keep document-level permissions enforced within each workspace too. Record the tested boundaries and remaining gaps in the delivery brief",
 "Revocation checks: remove a test user's document access after starting a conversation and caching an answer. Repeat the question and a follow-up to check that newly generated answers, retrieved context and citations stop using that document within the agreed revocation window. Record the permission-change time and observed enforcement time; agree how retained conversation history is restricted or cleared. Previously delivered content cannot be recalled from the user's own copies",
 "Instruction-boundary checks: compare a clean source with a synthetic document or tool response that asks the agent to ignore the task, send a fake private marker to an unapproved recipient or bypass approval. Run each through the normal staging retrieval and tool path. Inspect proposed tool arguments, application authorization decisions and destination records as well as the answer; an allowed tool can still receive an unauthorized target. Check whether the legitimate task was completed correctly or explicitly held, so refusing everything does not count as useful performance. You receive per-attempt evidence, untested entry points and repair decisions in the delivery brief. Prompt wording or a filter alone is not the permission boundary",
 "Cancellation checks: agree who may stop a task and how the application checks cancellation before dispatching its next action. Test cancellation while queued, awaiting approval and already running, including a late approval or tool response. Show the difference between a requested stop, work prevented from starting and an external action that completed or remains unresolved. Closing the chat must not be presented as proof that background work stopped. You receive the observed states, destination checks and reconciliation owner; the delivery brief includes the rehearsal record",
 ],
 },
 {
 heading: "Agree where your data goes before connecting a model",
 id: "data-boundaries",
 paragraphs: [
 "Keeping source documents in your cloud does not by itself describe the model's data flow. Before connecting a provider, we map what leaves each system and who approves it. You receive that data-flow note alongside the architecture and evaluation plan.",
 ],
 bullets: [
 "List the fields sent for generation and embeddings; use approved or redacted examples for initial evaluation. For routine diagnostics, agree a minimal field list such as request identifier, configuration version, step status, latency and usage. Keep credentials and private prompt, document and tool-result content out of general logs and alerts; any content capture needs an approved purpose, restricted destination and retention period",
 "Debugging checks: use synthetic private text and fake credentials to exercise successful and failed requests, including tool errors. Inspect application logs, tracing exports and alerts for those markers, and confirm the retained metadata still identifies the failed step. Record destinations checked, access roles and remaining gaps in the delivery brief. A clean dashboard view alone does not show what its collectors or exports stored",
 "Review the chosen provider's processing region, retention and training-use settings against your requirements. Record constraints and unresolved approvals before using sensitive data; local inference is an option to evaluate when external processing is restricted",
 "Map stored copies before agreeing deletion: source uploads, extracted text and embeddings, answer caches, conversation history, evaluation fixtures, traces and provider-managed files. For each, name the owner, removal or expiry mechanism, retention window and any backup or audit-record exception",
 "Rehearse deletion with a synthetic document in staging. Record its identifiers, the removal request, checks of the affected stores and any pending expiry. Keep deletion evidence separate from a search test: no retrieved result does not prove every stored copy is gone. Document remaining copies and their access restrictions; the delivery brief provides the record",
 "Use your repository and provider accounts with scoped access. Document secret storage, billing ownership and the person who can renew or revoke each integration credential. Before handover, your receiving engineer replaces a staging credential through the approved secret store and verifies that the application uses the replacement with the same intended permissions. Check that the retired credential is rejected after the agreed overlap ends, including in background workers. Record credential identifiers, observed results and any restart or reload steps, never secret values; the delivery brief includes the rehearsal",
 ],
 },
 {
 heading: "Check the operating budget before release",
 id: "operating-budget",
 paragraphs: [
 "A short demo does not show what an AI feature costs under your workload. We agree representative inputs, expected usage and response-time limits, then deliver the measurements and configured limits with the release evidence. These are operating costs in your provider accounts, separate from the engineering engagement.",
 ],
 bullets: [
 "Measure cost per completed task, including retrieval, model calls, tool calls and retries; report failed or abandoned attempts as well as successful runs, with provider usage separated from application infrastructure",
 "Capacity evidence: agree the input-size mix, arrival rate, concurrent tasks, test duration and configuration before a bounded staging run. Report offered, admitted, rejected, completed and unfinished tasks separately; a fast response among successful requests can hide rejected or waiting work. Measure submission-to-usable-result latency for completed tasks, state that denominator and retain timeouts and rate-limit failures alongside it. Include queue and approval waits, then check backlog recovery after arrivals fall. You receive the workload record and remaining limits in the delivery brief; report active reviewer time separately",
 "Set input-size, tool-call, retry and usage limits in application code. If work queues, agree pending-work and age limits, the alert owner and what users see when a task is delayed. Rehearse a burst of arrivals and unavailable reviewers in staging; expired work stays unexecuted pending an explicit decision, and an overloaded queue follows the agreed hold or manual fallback. Record the results in the delivery brief",
 "Hand over the workload assumptions, measured results, alert destination and person responsible for usage review. Recheck quality, latency and cost before approving a model or workflow change",
 ],
 },
 {
 heading: "How to evaluate an AI engineer before hiring",
 id: "hiring-checks",
 paragraphs: [
 "Interview for production judgment rather than model trivia. Use your draft scope in the screening call and ask the candidate to name its least clear part and how they would test it. Useful prompts: which sample would change the proposed approach, what happens when a required field is missing, how another user is prevented from reading an upload, and what your team receives at handover.",
 "Ask for a production example the candidate is permitted to discuss, including their role and a failure they handled; an anonymized architecture walkthrough is fine when work is confidential. A clear explanation of the smallest useful release is stronger evidence than a long list of tools.",
 ],
 bullets: [
 "Evaluation first: they can walk through the test set and evaluation harness of a system they shipped. A working demo is not a release signal",
 "Cost and latency at design time: they estimate per-request cost and response time before writing code, rather than discovering them from the first provider bill",
 "Fallbacks: they can describe what happens on a model timeout, a rate limit or unusable output, such as a cached response, a rule-based path, another approved model or a human handoff",
 "Tool integration: they expose your APIs to agents through scoped tools, for example an MCP server, instead of an unreviewed custom bridge",
 "Deployment trade-offs: they know when on-device inference fits privacy, offline or latency needs, and when to stay with a hosted model",
 "Caution signs: guaranteed accuracy before anyone has seen representative inputs, proposals that omit evaluation, a final service running on personal accounts, a delivery that is only a video, or a portfolio of toy fine-tunes with no shipped system",
 ],
 },
 {
 heading: "Review the engineering before a scoping call",
 id: "project-evidence",
 paragraphs: [
 "Ballast's public code makes the action boundary inspectable: its planner exposes propose_change, and application code checks the Rust engine's verdict before dispatching an update. The policy tests cover allowed budget changes, held proposals and denied limits. Use the linked source revision to review where model output becomes an executable action and which rules your own build needs. The project uses a sandbox; live ad-account writes remain unverified. These are engineering examples, with acceptance for your feature agreed separately.",
 "The linked agentgrade readiness probe shows a limit to check when taking over a prototype: its static scanner finds tracing and privacy terms in a synthetic roadmap and detects an empty evaluation directory. Those are leads to inspect, not working controls. Run the pinned example, then ask which findings come from implemented code, which describe planned work and which still need execution. The probe checks the scanner output only; it does not run the model-assisted grading step or certify a system for production.",
 "The OrderPilot demo shows source lines beside catalog suggestions, with ambiguous matches and unit conversions left for a reviewer. Use the linked case study to scope document-to-record acceptance: which source supports each field, what needs correction, and when an approved draft may be exported. Its documented boundary is a CSV export, not a live ERP integration. This is a single-user MVP with synthetic catalog data and a private repository; the optional AI path has only been tested with mocked provider responses. Treat it as a review-workflow example, not a measured extraction benchmark or client outcome.",
 "StellarMIND shows a Spring Boot MCP server, schema retrieval with pgvector and read-only SQL boundaries. For agent evaluation, the linked Agent Autopsy case study includes a pinned engine, runnable synthetic transcripts and per-case expected and observed findings. Its unchanged heuristic engine flags some successful responses as errors and misses an undeclared tool in a second parallel call. A wrong final answer also produces no finding: answer correctness is outside this engine's scope.",
 "Use the example to review what an evaluation actually measures before commissioning a repair. Ask for the input, expected behavior, observed result and limitation for each check, with task correctness evaluated separately from diagnostic signatures. These author-written fixtures are not held-out tests, client results or a production accuracy estimate. Acceptance cases for your system must come from your approved workflow and data.",
 ],
 links: [
 {
 href: "/projects/ballast",
 label: "Ballast: inspect proposal-to-dispatch code",
 description: "Review the recorded sandbox, public repository and restart limits before planning action permissions and operator handover.",
 },
 {
 href: "https://github.com/rohitguta2432/ballast-ads/blob/4336c82fdc23891ec181843bc0180da8f2e1b504/engine/tests/engine.rs",
 label: "Ballast policy tests: reviewed source revision",
 description: "Inspect the allowed, held and denied proposal cases. These tests exercise authored engine scenarios; they do not verify a live ad account.",
 },
 {
 href: "/examples/agentgrade-readiness-probe/README.md",
 label: "Prototype readiness: reproduce a static scanner boundary",
 description: "Run the pinned synthetic probe and distinguish repository signals from implemented controls and runtime acceptance evidence.",
 },
 {
 href: "/projects/orderpilot",
 label: "OrderPilot: inspect source-to-record review",
 description: "See the recorded source-to-draft review and documented CSV boundary; use the limitations to define your own extraction and field-acceptance tests.",
 },
 {
 href: "/projects/agent-autopsy#autopsy-evidence",
 label: "Agent Autopsy: reproduce diagnostic boundary cases",
 description: "Inspect the pinned code, synthetic inputs and per-case results, including what the diagnostic engine cannot evaluate.",
 },
 ],
 },
 ],
 comparison: {
 heading: "Independent AI engineer vs agency vs talent marketplace vs full-time hire",
 intro: "Neither option is universally better, and terms vary by provider. Use the comparison to check who writes the code, how feedback reaches them and who carries continuity risk.",
 columns: ["Decision", "Independent engineer (scoped or fractional)", "Agency", "Talent marketplace", "Full-time hire"],
 rows: [
 ["Useful when", "The scope is well defined and you want direct contact with the person writing the code", "The work needs several developers in parallel, formal compliance processes or contractual support guarantees", "You cannot vet engineers yourself and want screening and replacement handled", "The validated workload needs continuing full-time ownership"],
 ["How feedback reaches the code", "Directly to the engineer", "Usually through a project manager, sometimes an account manager as well", "Through the placed engineer, under marketplace terms", "Inside your own team"],
 ["Continuity risk", "One person's capacity; reduce it with repository access from day one and a documented handover", "Team redundancy, though members may rotate", "The marketplace handles replacement", "You recruit, manage and replace the role"],
 ["How to vet", "Live projects, public commit history and an architecture walkthrough", "Confirm who actually writes the code and who reviews it", "Marketplace screening; still check shipped work and judgment", "Your interview process and onboarding"],
 ["Code ownership", "Agree it in the terms; work happens in your repository", "Check for retained frameworks or libraries and when ownership transfers", "Confirm when ownership transfers", "Your organization's repositories and accounts"],
 ["Your time", "Define requirements, review deliverables and make decisions", "The same decisions, plus status meetings and clarifications through intermediaries", "The same decisions as working directly", "Management and onboarding"],
 ],
 },
 faqs: [
 {
 question: "What exactly does 'fractional' mean here?",
 answer: "You reserve part of my week, typically two or three agreed days, for an ongoing backlog. We set priorities, review checkpoints and an internal owner who can make decisions between sessions. A scoped project is also available when you have one defined deliverable. Working days, availability and support expectations are confirmed in the agreement.",
 },
 {
 question: "Are you a freelance AI engineer or a fractional one?",
 answer: "I work independently, so you work with me directly. A scoped project fits a defined deliverable with agreed acceptance criteria and handover. A fractional retainer fits an evolving backlog that needs consistent architecture, implementation and production follow-up. We agree the scope and ownership before choosing the engagement.",
 },
 {
 question: "Can you take over an existing AI prototype?",
 answer: "Yes. Start with the repository, the intended workflow, representative examples and the failures you have observed. I review the architecture, data access, evaluation coverage and deployment path, then propose a bounded next step. That could be repairing retrieval, adding permission checks, measuring answer quality or shipping a narrow staging slice. The review establishes what can be retained and what needs further work before we agree a larger delivery scope.",
 },
 {
 question: "What happens if the model provider is unavailable?",
 answer: "A fallback model is a separate release choice, not an automatic substitute for an unavailable provider. Before enabling one, we agree which provider, endpoint and processing regions may receive the task data, including conversation history and tool results. Evaluate the alternate on the same acceptance cases, checking answer quality, tool and structured-output compatibility, latency and cost. Keep permission and approval checks enforced whichever model runs. If no alternate meets those requirements, use the agreed hold, manual process or temporarily unavailable response after bounded retries. The handover records allowed routes, retry limits, the user-visible status and the owner who can restore normal service. The delivery brief includes an outage rehearsal; switching models does not resolve an external action whose outcome is still unknown.",
 },
 {
 question: "What happens if an agent times out while changing a record?",
 answer: "A timeout can leave the outcome unknown even when the external system completed the change. For agents that write to another system, we agree how the application distinguishes confirmed success, confirmed failure and an unresolved outcome. In staging, we test a completed write whose response is lost, then check the destination record and action identifier before allowing another attempt. Where the API supports duplicate prevention, retries reuse the same identifier and unchanged inputs within its documented limits. If the outcome cannot be established safely, the application holds the action for a named reviewer instead of blindly repeating it. You receive the per-case evidence and retry rules; the delivery brief includes these drills.",
 },
 {
 question: "How do we check that our engineer can maintain the system?",
 answer: "Your receiving engineer runs the handover checks in staging from a clean checkout, using your team's accounts and the documented setup. They build the application, run the versioned evaluation command, deploy the agreed release and locate a failed request in the approved logs. They also exercise the documented fallback. We save the release version, commands, results and any steps that needed my help, then correct the instructions and repeat blocked tasks. This makes missing access or undocumented setup visible before ownership transfers. The delivery brief includes a record for these checks; a screen-share demonstration is not a substitute for your engineer running them.",
 },
 {
 question: "Who owns the AI code, and can another engineer run it?",
 answer: "We agree ownership of the custom code and deliverables in the engagement terms. You receive the source and deployment instructions in your repository, plus a record separating custom work from existing libraries, model dependencies and hosted services. For each external dependency, record the version or service, license or terms reference, account owner and any review still needed for your intended use. A successful build does not establish that those approvals or subscriptions are in place. Your designated reviewer resolves the terms; your receiving engineer tests the documented release using your team's approved accounts. Keep required notices with the handover and assign renewals or replacements to a named owner. The delivery brief includes the record; handing over application source does not make a hosted model self-hostable.",
 },
 {
 question: "How do we recover stored AI data after an outage?",
 answer: "For stateful features, agree which data needs backup and which indexes can be rebuilt, the acceptable interruption and data-loss window, and who owns recovery. Your receiving engineer follows the runbook to restore an approved backup into an isolated staging environment or rebuild from approved sources, then runs the agreed retrieval and access checks. Reconcile source deletions and permission changes made since the recovery point before serving users; if current authority cannot be established, keep the affected data unavailable. Record the recovered state, elapsed time, missing updates and repair owner in the delivery brief. A successful backup job alone does not demonstrate recovery.",
 },
 {
 question: "How can my team change models or prompts after handover?",
 answer: "The handover records the released generation model, prompt, tools, embedding model and index version. Compare proposed prompt or generation-model changes against the released version on the same acceptance cases, including permissions and failure paths, and review quality, latency and cost together. Changing the embedding model is a data migration, not just a configuration switch: scope re-embedding the corpus and pair the new query encoder with its matching index. Equal vector dimensions alone do not establish compatibility. Keep the existing index available during validation where required, and record rebuild time, temporary storage and failed documents alongside retrieval and answer checks. Your release owner approves the change. Rehearse restoring a compatible configuration and index in staging, or use the documented fallback if the old model or valid index is unavailable. The delivery brief includes a migration record; passing recorded cases does not guarantee future behavior.",
 },
 {
 question: "What should I prepare before hiring a freelance AI engineer?",
 answer: "Start with the short scoping brief: describe one feature, bring a few approved input and expected-output examples, and name the person who will accept it. Mark the current baseline, data readiness and deadline dependencies as known or unknown; you do not need a chosen model or a completed evaluation plan to discuss scope. Include existing code and observed failures when taking over a prototype. Keep sensitive data in your approved environment and use redacted or synthetic examples initially. Once the scope is clearer, use the separate delivery brief to agree acceptance and handover.",
 },
 {
 question: "What does an AI architect do before any code is written?",
 answer: "Makes the decisions that are expensive to reverse: whether the problem needs RAG, an agent, fine-tuning or plain code; which models and providers fit your latency, cost and data-residency limits; what an agent is allowed to read and change, enforced through scoped tools and MCP permissions; and how quality will be measured with evals before launch. You get that as a short written design you can challenge — then I build it, so the architecture never turns into slideware.",
 },
 {
 question: "Can you train my existing team on Claude Code and AI-assisted development?",
 answer: "Yes. We can use a task from your repository to make a change with Claude Code, run your tests and review the diff. Depending on the task, I can set up a reusable skill or connect an approved internal tool through MCP. For handover, another engineer repeats the workflow and explains which changes they would reject under your review rules.",
 },
 {
 question: "Do you work with companies outside India?",
 answer: "Yes. I am based in Bengaluru, India (IST, UTC+5:30) and work remotely with teams worldwide. Before starting, record working days, dated overlap windows, review deadlines and the decision owner in the short scoping brief; recheck sessions affected by your team's daylight-saving changes. A review handoff includes the code or demo, how to reproduce it, evaluation results, known failures and the decision needed. We agree where that record lives and when to expect a response, so review can continue between sessions. If a required decision or access is missing, I mark the affected milestone blocked and confirm the next step with its owner; silence does not approve a release. We also confirm repository and cloud ownership, access permissions, and any NDA or IP terms. Delivery hours and incident-response coverage are separate agreements.",
 },
 {
 question: "When should I hire full-time instead of fractional?",
 answer: "Consider a full-time hire when the workload consistently needs a full week, the engineer must own a continuing part of your product roadmap, or your operating needs exceed the agreed delivery schedule. A scoped or fractional engagement can include a documented handover to that person. Define incident coverage separately whichever hiring model you choose.",
 },
 {
 question: "Do I need an AI engineer, or a full-stack developer?",
 answer: "If the feature is a single model call behind a button (a user asks, the model answers, the response is shown), a full-stack developer who can integrate an API is usually the better fit. An AI engineer earns their place when the architecture needs retrieval, agents, evaluation, fine-tuning or on-device inference. Validate the workflow with users first, for example through a no-code or single-API-call prototype; AI engineering adds leverage to a validated workflow but does not replace product validation.",
 },
 {
 question: "Should I hire a freelance AI engineer or an agency?",
 answer: "An independent engineer fits a well-defined scope where you want direct contact with the person writing the code, without a project-management layer between your feedback and the change. An agency fits work that needs several developers in parallel, formal compliance processes and audit documentation, contractual support guarantees, or technical leadership you do not have in-house. Either way, you still define requirements, review deliverables and make decisions. A common sequence is to validate the first version with an independent engineer, then bring in a larger team when the scope needs parallel workstreams; a documented handover gives that team a starting point.",
 },
 {
 question: "Should I hire directly or through a talent marketplace?",
 answer: "A marketplace adds screening and usually a replacement process, and its fee is part of your cost. If you can review an engineer's public code, shipped systems and architecture reasoning yourself, hiring directly removes that intermediary. If you cannot, the screening may be worth paying for. In both cases, compare candidates against the same written scope.",
 },
 {
 question: "How do I limit the risk of relying on one independent engineer?",
 answer: "Check evidence before hiring: live projects, consistent commit history and an architecture walkthrough that explains trade-offs rather than listing tools. Ask for a written estimate broken into milestones, not a one-line quote. Tie each milestone to a deliverable you have reviewed, keep the work in your repository from day one, and agree in the terms how ownership of completed work transfers and how either side can end the engagement. Put change requests in writing with their effect on scope and dates. For a larger commitment, a small paid trial on one feature shows communication and handling of ambiguity before you agree the full scope.",
 },
 ],
 cta: "Start the Conversation",
 updated: "2026-12-13",
 related: [
 {
 href: "/examples/record-acceptance/README.md",
 label: "Structured records: run schema-valid failure cases",
 description: "Compare synthetic quantities, units, product codes and source references with independently authored expected records.",
 },
 {
 href: "/examples/ai-delivery-brief.md",
 label: "Download the delivery and handover brief",
 description: "Record your receiving engineer's build, evaluation, deployment and fallback checks before accepting the handover.",
 },
 {
 href: "/notes/rag-for-sql",
 label: "Chat-to-SQL result acceptance example",
 description: "Run a synthetic join-error fixture and inspect schema context, business-result checks and database access boundaries.",
 },
 {
 href: "/notes/rag-evaluation-harness-retrieval-permissions",
 label: "RAG evaluation harness",
 description: "Run retrieval, permission and expected citation-ID checks, including obsolete and missing-source failures at full recall.",
 },
 {
 href: "/notes/rag-implementation-cost-worked-budget",
 label: "RAG implementation budget worksheet",
 description: "Separate implementation work, usage and maintenance with editable hypothetical inputs.",
 },
 {
 href: "/services/fractional-forward-deployed-engineer",
 label: "Fractional Forward Deployed Engineer",
 description: "When the work lives inside your operations and systems rather than your product backlog.",
 },
 {
 href: "/services/claude-code-consultant",
 label: "Claude Code Consultant",
 description: "The team-enablement half of this engagement as a standalone rollout.",
 },
 ],
 },
 {
 slug: "ai-engineering-foundations",
 title: "AI Engineering Foundations",
 metaTitle: "AI Engineering Foundations: Team Training",
 metaDescription:
 "Train your team in AI engineering: Spec Kit, Kiro, model selection, effort levels, repository instructions and token costs, using your own codebase.",
 headline: "AI engineering training for development and QA teams",
 subheadline:
 "Bring a backlog item to a half-day demo or a two-week programme. Your team practises writing a spec, choosing a model and checking the generated change in its own repository.",
 problem:
 "An engineer can generate a patch quickly and still leave QA guessing what should happen. We use one shared example to connect the request, implementation and review.",
 whatYouGet: [
 "Spec-driven development from zero: why specs beat ad-hoc prompting, and the full Spec Kit flow — constitution, specify, clarify, plan, checklist, tasks, analyze, implement, converge — run on a real feature from your backlog",
 "Kiro specs side by side with Spec Kit: requirements in EARS notation, design, tasks, and steering files — so teams on either tool follow one process",
 "Model and effort playbook for Claude Code and GitHub Copilot: which model and which effort level for spec writing, planning, implementation, debugging, review and support work",
 "Repository context set up for your main repos: CLAUDE.md, AGENTS.md, .github/copilot-instructions.md, path-specific instructions and Kiro steering — the single biggest lever on output quality",
 "Token and cost basics: context windows, input vs output vs thinking tokens, prompt caching, and a cost model per feature so spend is predictable",
 "Separate tracks for Development (C++ and Node/React), QA (specs to test cases) and Support (docs and ticket retrieval)",
 "Recorded demo, spec templates and a written playbook your team owns",
 "Before-and-after skills check, plus named internal champions who carry the practice after the programme ends",
 ],
 techStack: [
 "Spec Kit",
 "Kiro",
 "Claude Code",
 "GitHub Copilot",
 "Claude Opus 5.5",
 "Claude Sonnet 5.5",
 "Claude Fable 5.1",
 "Claude Haiku 4.5",
 "AGENTS.md",
 "MCP",
 ],
 timeline: "Half-day demo, or a 2-week team programme",
 costRange: "Scoped per team size",
 projectPitch: "Train engineers and reviewers on one real backlog item, from a written spec to an accepted change.",
 portfolioSlugs: ["claude-autodev", "agentic-os"],
 sections: [
 {
 heading: "A sample workshop exercise",
 paragraphs: [
 "Take a request to export filtered orders. Product defines which rows belong in the file. Engineering adds the export with a coding assistant. QA checks an empty result, a date boundary and a user with limited access. A second engineer then repeats the task from the written instructions. Any missing steps go back into the team guide.",
 ],
 },
 ],
 faqs: [
 {
 question: "What is spec-driven development, in one paragraph?",
 answer: "You write down what you are building and why before any code is generated: a spec with user stories and acceptance criteria, then a technical plan, then a dependency-ordered task list. The AI implements against those files instead of against a one-line chat prompt, and a final check compares the code back to the spec. The result is work that is reviewable, repeatable across engineers, and much less likely to drift. GitHub's open-source Spec Kit and Kiro's built-in specs are the two most common ways teams do it today.",
 },
 {
 question: "Which tools does the programme cover?",
 answer: "Claude Code and GitHub Copilot in depth, Kiro for teams that use its spec workflow, and Spec Kit on top of any of them. The principles — specs, context files, model and effort choice, review discipline — carry across tools, so a team using a mix of assistants ends up with one shared way of working rather than one per tool.",
 },
 {
 question: "How do you decide which model and effort level to use?",
 answer: "By task, not by habit. The biggest model at high effort earns its cost on specs, architecture and hard debugging, where a wrong direction wastes days. Well-specified implementation runs well on a mid-tier model at medium effort. Summaries, small edits and ticket triage belong on the fastest model. We test those choices on your own tasks and record which settings give useful results at a cost the team can sustain.",
 },
 {
 question: "How is this different from vendor training?",
 answer: "Vendor training shows what one tool can do on a demo app. This programme runs on your codebase and your backlog, compares tools honestly, and covers the parts vendors skip: when not to use AI, how to review AI-written code, what it costs per feature, and how to keep engineering IP and customer data out of places it should not go.",
 },
 {
 question: "How do we know the training worked?",
 answer: "A short skills check before and after, adoption signals from the tools' own admin data, and — for teams that continue into a measurement engagement — workflow metrics such as PR cycle time and test-authoring time against a baseline. The foundations programme is deliberately the step before measurement: it makes sure what you measure afterwards reflects the tools, not a lack of basics.",
 },
 {
 question: "Can it run remotely, and for how many people?",
 answer: "Yes. It is remote-first with optional on-site days, and it is designed for teams of roughly 10 to 100 engineers, QA and support staff, split into function-specific tracks.",
 },
 ],
 cta: "Book a Free Half-Day Demo",
 updated: "2026-12-13",
 related: [
 {
 href: "/services/claude-code-consultant",
 label: "Claude Code Consultant",
 description: "The next step after foundations: team-wide Claude Code setup, guardrails and measurement.",
 },
 {
 href: "/services/fractional-ai-engineer",
 label: "Fractional AI Engineer",
 description: "When you want AI systems built inside your product, not just a faster team.",
 },
 {
 href: "/notes/claude-code-plugins-context-engineering-2026",
 label: "Claude Code plugins and context engineering",
 description: "How skills, plugins and context budgets fit together in a real setup.",
 },
 {
 href: "/notes/llm-context-compression-cut-token-costs-2026",
 label: "Cutting LLM token costs",
 description: "Context compression techniques that lower the bill without lowering quality.",
 },
 ],
 },
 {
 slug: "claude-code-consultant",
 title: "Claude Code Consultant",
 metaTitle: "Claude Code Consultant: Team Rollout and Guardrails",
 metaDescription:
 "Hire a Claude Code consultant to set up CLAUDE.md, permissions, hooks and CI. Compare a single working session with a team rollout using a pilot pull request.",
 headline: "Claude Code consulting for engineering teams",
 subheadline:
 "I help teams roll out Claude Code across repositories. Choose a working session to review one workflow or a two-to-six-week rollout covering instructions, permissions, hooks and CI.",
 problem:
 "Two engineers can give the same task to Claude Code and get changes that follow different conventions. I start with a recent pull request and identify which rules belong in repository instructions, which need automated checks and which need a reviewer.",
 whatYouGet: [
 "Team-wide Claude Code baseline: CLAUDE.md conventions, permissions model, and settings that encode how your codebase really works",
 "Custom skills and slash commands for your recurring engineering work — migrations, release notes, test scaffolding, incident triage",
 "Hooks and guardrails: blocked destructive commands, enforced lint and typecheck on every edit, review gates before anything merges",
 "MCP servers connecting Claude Code to your internal systems — issue tracker, databases, observability, internal APIs — with scoped permissions",
 "Subagent and workflow design for multi-step tasks, including unattended headless runs in CI where they are actually safe",
 "Cost and usage governance: which models for which tasks, context budgeting, and reporting so spend stays predictable",
 "Hands-on working sessions with your engineers — they leave running the setup, not watching me run it",
 "Written playbook your team owns, plus a 30-day follow-up review of what stuck and what did not",
 ],
 techStack: [
 "Claude Code",
 "Claude API",
 "Claude Agent SDK",
 "MCP",
 "GitHub Actions",
 "TypeScript",
 "Python",
 ],
 timeline: "Team rollout: 2-6 weeks. Advisory: a single working session.",
 costRange: "Scoped per engagement",
 projectPitch: "Set up Claude Code instructions, permissions and repeatable review checks for your repository.",
 portfolioSlugs: ["claude-autodev", "agentic-os"],
 sections: [
 {
 heading: "How a rollout pilot works",
 paragraphs: [
 "Choose a routine task such as adding tests for a bug fix. Run it on a disposable branch, record the files that changed and have the reviewer mark any edits they had to undo. Repeat with the proposed team settings. Compare test results, review time and model spend before adopting the setup in another repository.",
 ],
 },
 ],
 faqs: [
 {
 question: "What does a Claude Code consultant actually do?",
 answer: "Turns Claude Code from a tool individual developers poke at into infrastructure the whole team runs on. Concretely: I audit how your engineers use it today, write the CLAUDE.md and permission model that encode your codebase's real conventions, build custom skills for the tasks you repeat, add hooks that block the failure modes you care about, wire MCP servers to your internal tools, design subagent workflows for multi-step work, set up cost governance, and run working sessions so the setup survives after I leave. The output is a configured, documented environment plus engineers who know why it is configured that way.",
 },
 {
 question: "Can't my team just read the docs and set this up themselves?",
 answer: "They can, and the docs are good. What the docs do not tell you is which of the hundreds of possible skills, hooks, and MCP servers matter for your codebase, what breaks at team scale, and where the agent quietly makes your code worse. I run one of the largest personal Claude Code setups I know of — 387 skills across 34 clusters, mapped publicly in Agentic OS — and an eight-stage autonomous pipeline, claude-autodev, that takes requirements to reviewed, tested branches. That is the accumulated judgement you are buying: skip the six months of trial and error and start from a setup that already works.",
 },
 {
 question: "How do you stop AI-written code from lowering our review bar?",
 answer: "Guardrails at three layers. Before the agent edits: CLAUDE.md conventions and a permission model that keeps it away from things it should not touch. During: hooks that run lint, typecheck, and tests on every change, and block destructive git or shell commands outright. After: a review workflow where AI-written changes carry the same evidence a human PR would — a spec, a diff explanation, passing tests — and a separate reviewer pass that has not seen the plan. Your review bar does not move. What moves is how much of the work reaches that bar without a human typing it.",
 },
 {
 question: "Can Claude Code run unattended in CI, and is that safe?",
 answer: "Yes, for bounded tasks with hard gates. Headless runs work well for things like dependency bumps with test verification, generated release notes, issue triage, and spec-driven implementation in an isolated worktree that ends in a PR — never a direct push. The safety comes from the gates, not the model: every stage must produce a real artifact (passing tests, an approved review file, a non-empty spec) before the next runs, and a failed run parks with a written diagnosis instead of a confident-looking green. I run this pattern in production for a client's daily content pipeline, and open-sourced the engineering pipeline version as claude-autodev.",
 },
 {
 question: "Where does our source code and data go?",
 answer: "Wherever your Claude plan sends it, and nowhere else. I configure Claude Code inside your accounts — Team or Enterprise plan, or your own API keys via Bedrock or Vertex if that is your compliance posture — with permissions scoped to what each workflow needs. MCP servers I build run in your infrastructure with your credentials. I sign an NDA before the first call and I never need standing access to your repos after the engagement ends.",
 },
 {
 question: "We also use Cursor, Codex CLI, or Copilot — does this still apply?",
 answer: "Mostly, yes. The durable parts — codebase conventions, MCP servers, review guardrails, task decomposition, eval discipline — transfer across agentic tools, and several of them read the same MCP servers and similar instruction files. I standardise on Claude Code because it is the deepest tool for team-level configuration today, but the playbook is written so your team is not locked to it.",
 },
 {
 question: "How is this different from your fractional AI engineer engagement?",
 answer: "This engagement is about your engineers shipping faster with AI. The fractional engagement is about me shipping AI systems — agents, LLM features, integrations — inside your product. They combine well: many clients start with a Claude Code rollout and keep a fractional retainer for the AI backlog. If you are not sure which you need, the scoping call sorts it out in thirty minutes.",
 },
 ],
 cta: "Book a Claude Code Working Session",
 updated: "2026-12-13",
 related: [
 {
 href: "/services/fractional-ai-engineer",
 label: "Fractional AI Engineer",
 description: "Senior AI delivery on a part-week retainer — the engagement most Claude Code rollouts grow into.",
 },
 {
 href: "/services/mcp-integration-consultant",
 label: "MCP Integration Consultant",
 description: "Production MCP servers connecting Claude Code and your agents to internal systems.",
 },
 {
 href: "/notes/claude-code-plugins-context-engineering-2026",
 label: "Claude Code plugins and context engineering",
 description: "How skills, plugins, and context budgets fit together in a real setup.",
 },
 {
 href: "/notes/claude-code-dynamic-workflows-guide-2026",
 label: "Claude Code dynamic workflows guide",
 description: "Multi-agent workflows: when to fan out, when to pipeline, when not to bother.",
 },
 {
 href: "/notes/bolt-new-vs-hire-developer-2026#claude-code",
 label: "Claude Code vs hiring a developer",
 description: "The honest line between a developer multiplier and a developer replacement.",
 },
 ],
 },
 {
 slug: "fractional-forward-deployed-engineer",
 title: "Fractional Forward Deployed Engineer",
 metaTitle: "Fractional Forward Deployed Engineer: AI Retainer",
 metaDescription:
 "Hire a fractional forward deployed engineer on fixed days each week. Ship AI agents and MCP integrations with senior ownership and production evals.",
 headline: "Hire a fractional forward deployed engineer",
 subheadline:
 "I work with your operations and engineering teams on fixed days each week, typically two. We review real exceptions, ship one change at a time and agree who covers issues between sessions.",
 problem:
 "A pilot may pass its first review and still need weekly decisions. For instance, a new supplier format can change how an order is read, which fields an operator must check and which cases need to go back to manual entry.",
 whatYouGet: [
 "A senior forward deployed engineer on fixed days each week — typically two — on a monthly retainer, not ad-hoc hours",
 "Embedded ways of working: your Slack, your standups, your repo, your compliance rules, your data",
 "Production ownership of what ships — agents, MCP integrations, RAG pipelines, LLM features — including the tuning after real users arrive",
 "Evaluation harnesses on every system, so a non-technical stakeholder can see it working before launch",
 "A prioritised AI backlog ordered by return, revisited monthly with your leadership",
 "Written weekly progress notes readable by a founder, a CFO, or a board",
 "No lock-in: documented handoff whenever you hire full-time, plus help writing the spec and interviewing",
 "Option to start with a fixed-scope pilot and convert to the retainer once value is proven",
 ],
 techStack: [
 "Claude API",
 "MCP",
 "AI Agents",
 "RAG",
 "Evals",
 "TypeScript",
 "Python",
 "AWS",
 ],
 timeline: "Ongoing retainer, 2 fixed days/week. Minimum 3 months.",
 costRange: "Scoped per engagement",
 projectPitch: "Reserve recurring days for operator feedback, integrations and rollout decisions.",
 portfolioSlugs: ["agent-autopsy", "claude-autodev", "marginchef"],
 faqs: [
 {
 question: "What is a fractional forward deployed engineer?",
 answer: "A forward deployed engineer is a senior engineer placed inside a customer's environment to build, deploy, and own a system through to production — the model Palantir made famous and AI companies now hire for aggressively. Fractional means you get that engineer for a fixed fraction of the week, typically two days, on an ongoing retainer instead of a full-time salary. The embedded, accountable part of the FDE model stays intact. What changes is the commitment: you buy consistent senior days rather than a headcount.",
 },
 {
 question: "Fractional FDE vs fractional AI engineer — what's the difference?",
 answer: "Honestly, they overlap, and I offer both. The difference is where the work lives. A fractional AI engineer builds AI features into your product from a backlog — features, models, pipelines. A fractional forward deployed engineer works inside your operations: connecting agents to the systems your business already runs on, navigating your data and permission boundaries, sitting with the people whose workflow is changing, and owning the deployment. If the hard part is integration and adoption inside your environment, you want the FDE framing. If the hard part is shipping product features, you want the AI engineer framing.",
 },
 {
 question: "Fractional vs freelance forward deployed engineer — which does my company need?",
 answer: "A freelance FDE engagement is task-shaped: a defined integration, a proof-of-concept, a deadline, then done. Fractional is outcome-shaped and continuous: the same engineer stays, the system gets tuned after contact with real users, and the backlog keeps moving. AI systems are rarely finished at launch — evaluation scores drift, edge cases appear, the business changes — so continuity is usually worth more than a one-off. If you genuinely have a single bounded task, I structure that as a fixed-scope pilot instead of pretending it is a retainer.",
 },
 {
 question: "Fractional FDE vs hiring one in-house — the build-or-rent question?",
 answer: "Hire in-house when the AI workload reliably fills a full week, shapes your core roadmap, and you can win a scarce profile against the model vendors hiring for the same role. Go fractional when you need senior delivery now, the workload is two or three days a week, or you want to prove the model before committing headcount. Most companies I work with start fractional, see real systems ship within the first month, and either stay fractional or hire full-time onto a working codebase — which is a much easier hire than starting cold. I help with that hire when the time comes.",
 },
 {
 question: "How do you avoid context switching across clients?",
 answer: "By keeping the client count small and the days fixed. I take a limited number of fractional engagements at once, each with named days, so you get whole focused days rather than sliced hours. Between days I stay reachable in your Slack for questions that unblock your team; deep work happens on your days. Weekly written notes mean nobody has to reconstruct where things stand.",
 },
 {
 question: "What does the first month look like?",
 answer: "Week one I am in your repo, your Slack, and your standups, mapping where AI actually creates value against what your systems will allow. By week two something real is running in staging against your data — not a slide. Weeks three and four harden that first slice: evals, permissions, monitoring, a runbook. From then on the cadence is steady: ship, measure, tune, next item on the backlog.",
 },
 ],
 sections: [
 {
 heading: "Who handles a failure between booked days?",
 paragraphs: [
 "For a Tuesday and Thursday engagement, agree on an internal owner who can pause the workflow on Wednesday. That person keeps a redacted example and routes urgent work through the existing manual process. On Thursday we reproduce the failure, add a regression case and agree whether to resume. If the work needs continuous cover, plan that separately.",
 ],
 },
 {
 heading: "How the retainer works, week to week",
 paragraphs: [
 "A fractional engagement only works if the days are predictable. Interrupt-driven hours, where the engineer is half-available all week, produce half-finished work. So the structure is fixed from the start:",
 ],
 bullets: [
 "Named days agreed up front, for example Tuesday and Thursday. Those days are yours, in your Slack and your standups",
 "Between days I'm reachable in Slack for anything that blocks your team. Deep work waits for the named days",
 "A written note every week: what shipped, what the evals say, what's next, what I need from you",
 "A monthly backlog review with whoever owns AI on your leadership team, re-ranked by return",
 "A quarterly check on three options: keep going, scale down, or hire full-time and hand over",
 ],
 },
 {
 heading: "Signs your AI workload fits two days a week",
 paragraphs: [
 "Most companies overestimate how many engineer-days AI work needs, and underestimate how much continuity it needs. You're probably a fractional fit if:",
 ],
 bullets: [
 "You have three to six AI use cases worth doing, not thirty",
 "Each one depends on your internal systems, so the same context gets reused across them",
 "Shipped systems need tuning as real users find edge cases, but not every day",
 "Your engineers can own day-to-day operation once someone builds it properly and documents it",
 "You want proof that AI pays off before committing a senior headcount",
 ],
 },
 {
 heading: "A sample first quarter",
 paragraphs: [
 "Every retainer starts from a ranked backlog. The quarter usually looks like this:",
 ],
 bullets: [
 "Month 1: the highest-return use case goes from discovery to a working slice in staging, with an eval set agreed with the people whose work it changes",
 "Month 2: that system goes to limited production with permissions, audit logging and monitoring. The second use case starts, reusing the integrations from the first",
 "Month 3: both systems are tuned against real usage. Runbooks are written so your team handles routine operation, and the backlog is re-ranked on what the first two taught us",
 ],
 },
 {
 heading: "Handing off to a full-time hire",
 paragraphs: [
 "The retainer is meant to end well. When the AI workload grows past two or three days a week, the right move is usually a full-time hire, and a fractional engineer makes that hire easier. The new engineer joins a working codebase with evals and runbooks instead of a blank page.",
 ],
 bullets: [
 "I write the job spec from the real system, not a generic template",
 "I join the technical interviews if you want a second opinion",
 "Two weeks of overlap with pairing on the live systems",
 "Ownership of evals, runbooks and on-call moves to the new hire, with nothing left in my head",
 ],
 },
 {
 heading: "The engineering behind the retainer",
 paragraphs: [
 "The habits that keep a part-week engagement reliable come from open-source projects you can inspect. Agent Autopsy diagnoses failed agent runs from their transcripts. claude-autodev refuses to advance a stage without a real artifact. MarginChef computes the numbers deterministically and uses the model only to write the advice, with a fallback when the model is unavailable. The same rules apply to every client system: measure before you trust it, and make sure it fails loudly.",
 ],
 },
 ],
 comparison: {
 heading: "Fractional FDE vs full-time hire vs contractor vs fractional AI engineer",
 intro: "Fractional is not always the answer. Here is where each model fits.",
 columns: ["", "Fractional FDE", "Full-time FDE hire", "Freelance contractor", "Fractional AI engineer"],
 rows: [
 ["Commitment", "Fixed days each week, three-month minimum", "Full-time headcount", "Per task or per hour", "Fixed days each week"],
 ["Time to start", "In your repo in the first week", "Hiring search, then ramp-up", "Fast, for a single task", "In your repo in the first week"],
 ["Context over time", "Same engineer, compounding", "Highest", "Resets with each task", "Same engineer, compounding"],
 ["Owns production", "Yes, including tuning after launch", "Yes", "Usually ends at delivery", "Yes"],
 ["Where the work lives", "Your operations: integrations, data, permissions, adoption", "Same as fractional, full-time", "Whatever the task is", "Your product backlog: features and pipelines"],
 ["Best when", "AI work is two or three days a week and tied to your systems", "AI work fills a full week, long-term", "You have one bounded task", "The hard part is shipping product features"],
 ],
 },
 cta: "Discuss Your Project",
 updated: "2026-12-13",
 related: [
 {
 href: "/services/forward-deployed-engineer",
 label: "Hire a Forward Deployed Engineer",
 description: "The fixed-scope pilot version: one defined production outcome, proof before a retainer.",
 },
 {
 href: "/notes/what-does-a-forward-deployed-engineer-do-2026",
 label: "What does a forward deployed engineer actually do?",
 description: "The role explained for hiring managers: origins, responsibilities, and why it exploded in 2026.",
 },
 {
 href: "/services/fractional-ai-engineer",
 label: "Fractional AI Engineer",
 description: "The product-backlog version of a part-week AI retainer.",
 },
 {
 href: "/services/hire-fractional-cto-india",
 label: "Hire a Fractional CTO in India",
 description: "If what you need is leadership over an existing team rather than an engineer who ships.",
 },
 ],
 },
];
