import AgentDetail, { createAgentDetailMetadata, type AgentDetailConfig } from "@/components/AgentDetail";
import CadenceDemo from "@/components/CadenceDemo";
import type { Metadata } from "next";

const config: AgentDetailConfig = {
    name: "Cadence",
    path: "/agents/cadence",
    repoUrl: "https://github.com/rohitguta2432/cadence",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    dateLabel: "November 28, 2026",
    seoTitle: "Cadence: SEO Content Agent with a Structural Linter",
    seoDescription:
        "Cadence takes a topic to a publish-ready post: title, meta, slug, body, FAQ and JSON-LD. A structural SEO linter grades each draft before it is saved.",
    keywords: [
        "SEO content agent",
        "automated blog post pipeline",
        "SEO structural linter",
        "AI content agent with validation",
        "generate blog post with JSON-LD",
        "MDX blog automation",
        "open source SEO content tool",
        "content pipeline MCP server",
    ],
    definition:
        "Cadence is an open-source content agent that takes a topic to a publish-ready blog post in one pipeline run. It picks the next unused topic, outlines it, drafts the title, meta description, slug, body, FAQ and JSON-LD schema, then runs a structural SEO linter and revises once if the draft fails. The result is saved as an MDX file.",
    eyebrow: "Open source · deterministic pipeline · eval-gated",
    headline: "Cadence — An SEO Content Agent That Lints Every Post Before It Ships",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Python, FastAPI; TypeScript port on this page",
    featureList: [
        "Topic queue with novelty check",
        "Drafts title, meta, slug, body, FAQ and JSON-LD",
        "Structural SEO linter with one automatic revision",
        "MDX output with YAML frontmatter",
        "Tools exposed over MCP",
    ],
    Demo: CadenceDemo,
    demoTitle: "Draft and lint a post",
    demoDescription:
        "Pick a topic and Cadence drafts the full post, then grades it pass or fail. No API key is used, and the same topic always produces the same audited draft.",
    checksTitle: "What Cadence produces and checks",
    checksDescription: "The parts of a post that are tedious to get right by hand, checked the same way every time.",
    checkGroups: [
        {
            title: "What a draft contains",
            items: [
                { name: "SEO title", desc: "50 to 60 characters" },
                { name: "Meta description", desc: "150 to 160 characters" },
                { name: "Slug and H1", desc: "the H1 includes the target keyword" },
                { name: "Intro and body", desc: "the keyword appears in the first 100 words, followed by H2 and H3 sections" },
                { name: "FAQ and schema", desc: "three questions with answers, plus Article and FAQPage JSON-LD" },
            ],
        },
        {
            title: "What the linter checks",
            items: [
                { name: "Lengths", desc: "title and meta description within range, and a minimum word count" },
                { name: "Keyword placement", desc: "in the title, the H1 and the intro" },
                { name: "Structure", desc: "enough H2 sections and a FAQ present" },
                { name: "Schema", desc: "the JSON-LD parses and is valid" },
                { name: "Filler", desc: "no phrases from the banned-filler list" },
            ],
        },
    ],
    stepsTitle: "How does Cadence work? Pick → draft → validate → save",
    stepsDescription: "A plain tool-calling loop with no agent framework, so the logic is readable.",
    steps: [
        {
            title: "1 · pick_topic",
            tag: "novelty-checked",
            body: "Takes the next unused topic from a niche queue, so the same post is never written twice.",
        },
        {
            title: "2 · draft_post",
            tag: "outline + draft",
            body: "Outlines the H2 and H3 structure, then writes the title, meta description, slug, body, FAQ and JSON-LD.",
        },
        {
            title: "3 · validate_seo",
            tag: "structural lint",
            body: "Runs the linter over the draft. If it fails, the agent revises once and lints again.",
        },
        {
            title: "4 · save_post",
            tag: "MDX",
            body: "Writes a publish-ready MDX file with YAML frontmatter and the JSON-LD block.",
        },
    ],
    evalTitle: "Eval results on the golden dataset",
    evalPoints: [
        {
            label: "12 cases, including traps",
            body: "a topic whose naive title would be too short, topics where the keyword is not in the topic string, and keyword-placement traps in the intro and H1.",
        },
        {
            label: "100% SEO validity",
            body: "every structural check passes; the gate is 95%.",
        },
        {
            label: "100% keyword placement and schema validity",
            body: "title, H1 and intro carry the keyword, and the Article and FAQPage JSON-LD is valid.",
        },
        {
            label: "0% duplicate slugs",
            body: "and no banned filler phrases. The suite exits non-zero on any regression.",
        },
    ],
    limits: [
        "These numbers measure structure, not results. Cadence makes no claim about traffic or rankings.",
        "A post can pass every structural check and still be thin or wrong. The linter does not check facts.",
        "The default provider is a deterministic mock, which is what makes runs reproducible. Model-written prose needs an OpenAI-compatible provider.",
        "Cadence writes the file. Publishing it, and deciding whether it should be published, is still yours.",
    ],
    faqs: [
        {
            question: "Does Cadence publish posts automatically?",
            answer:
                "It saves a publish-ready MDX file. A FastAPI endpoint, POST /publish, runs the pipeline for a niche, so a scheduler can call it; what happens to the file afterwards is up to your site's build.",
        },
        {
            question: "Why lint the structure instead of trusting the model?",
            answer:
                "Model drafts are inconsistent about the mechanical parts: a title that is too long, a keyword missing from the H1, a broken JSON-LD block. Those are cheap to check with code, so Cadence checks them every time and revises when one fails.",
        },
        {
            question: "Do I need an API key?",
            answer:
                "Not for the default run. The built-in provider is deterministic and needs no key, which is also how the eval suite runs. You can switch to an OpenAI-compatible provider.",
        },
        {
            question: "Can another agent use Cadence's tools?",
            answer:
                "Yes. The same tools are exposed over MCP on stdio, so a client such as Claude Desktop or an IDE can draft and validate posts directly.",
        },
    ],
    related: [
        { href: "/agents", label: "All autonomous agents in the Agent Host" },
        { href: "/agents/loopr", label: "Loopr — self-improving prompt-optimization loop" },
        { href: "/notes", label: "Engineering notes" },
        { href: "/services", label: "Hire Rohit: build an AI product with evals" },
    ],
};

export async function generateMetadata(): Promise<Metadata> {
    return createAgentDetailMetadata(config);
}

export default function CadencePage() {
    return <AgentDetail config={config} />;
}
