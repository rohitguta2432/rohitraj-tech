import AgentDetail, { createAgentDetailMetadata, type AgentDetailConfig } from "@/components/AgentDetail";
import LooproDemo from "@/components/LooproDemo";
import type { Metadata } from "next";

const config: AgentDetailConfig = {
    name: "Loopr",
    path: "/agents/loopr",
    repoUrl: "https://github.com/rohitguta2432/loopr",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    dateLabel: "November 28, 2026",
    seoTitle: "Loopr: Self-Improving Prompt Optimization Loop",
    seoDescription:
        "Loopr runs a prompt against your eval cases, scores the outputs, reflects on failures and rewrites the prompt until it converges. Local-first on Ollama.",
    keywords: [
        "prompt optimization loop",
        "automatic prompt optimization",
        "self-improving prompt",
        "GEPA reflective prompt evolution",
        "prompt eval with Ollama",
        "local LLM prompt tuning",
        "open source prompt optimizer",
        "deterministic prompt scoring",
    ],
    definition:
        "Loopr is an open-source prompt-optimization loop. Give it a task prompt and a handful of eval cases; it runs the prompt, scores every output with a deterministic scorer, reflects on the failures in plain language, rewrites the prompt, and repeats until it converges on the best-scoring version. It runs locally on Ollama, with OpenAI or Anthropic as an optional fallback.",
    eyebrow: "Open source · local-first · deterministic scoring",
    headline: "Loopr — A Self-Improving Prompt-Optimization Loop That Runs on Local Models",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Python, Ollama",
    featureList: [
        "Run, score, reflect, rewrite loop",
        "Five scorers: exact, contains, regex, json_field, llm_judge",
        "Stops on converged, plateau or budget",
        "Local Ollama backend with OpenAI and Anthropic fallback",
        "Per-iteration trace of every prompt and score",
    ],
    Demo: LooproDemo,
    demoTitle: "Watch a prompt improve itself",
    demoDescription:
        "Pick a task and step through the loop. This panel replays runs captured on a local Ollama model; scoring and the stop decision are deterministic, so the same task always converges the same way.",
    checksTitle: "What Loopr gives you",
    checksDescription: "The answer to “which prompt actually works best for this task?”, produced by a loop instead of by hand.",
    checkGroups: [
        {
            title: "Scorers",
            items: [
                { name: "exact", desc: "the output must equal the expected value" },
                { name: "contains", desc: "the output must include the expected text" },
                { name: "regex", desc: "the output must match a pattern" },
                { name: "json_field", desc: "the output must parse as JSON and a named field must match" },
                { name: "llm_judge", desc: "a model grades the output when no exact rule fits" },
            ],
        },
        {
            title: "Stop conditions",
            items: [
                { name: "converged", desc: "the score reached the target" },
                { name: "plateau", desc: "no improvement for a set number of iterations" },
                { name: "budget", desc: "the iteration budget is spent" },
                { name: "Safe rewrites", desc: "if a rewrite cannot be parsed or drops the {input} placeholder, Loopr keeps the current prompt" },
            ],
        },
    ],
    stepsTitle: "How does Loopr work? Run → score → reflect → rewrite",
    stepsDescription: "The model only runs the task and phrases the reflection. Scoring and stopping are plain code.",
    steps: [
        {
            title: "1 · Run",
            tag: "LLM",
            body: "The candidate prompt is executed on every eval case in the task file.",
        },
        {
            title: "2 · Score",
            tag: "deterministic",
            body: "A scorer grades each output from 0 to 1. The best-scoring prompt so far is kept.",
        },
        {
            title: "3 · Reflect",
            tag: "LLM, GEPA-lite",
            body: "The failures are handed back to the model, which diagnoses what the prompt is missing and proposes a better one.",
        },
        {
            title: "4 · Rewrite",
            tag: "loop",
            body: "The new prompt becomes the next candidate, and the loop repeats until it converges, plateaus or runs out of budget.",
        },
    ],
    evalTitle: "What has been measured",
    evalPoints: [
        {
            label: "0% → 100% in one iteration",
            body: "on a JSON-extraction task with local qwen2.5:14b. The seed prompt “Extract info from this bio.” produced no parseable JSON; Loopr diagnosed the missing format constraint and rewrote the prompt itself.",
        },
        {
            label: "28-case pytest suite",
            body: "gates the deterministic core: scorers, stop decisions and the rewrite guard.",
        },
        {
            label: "Reproducible runs",
            body: "for a fixed model, because scoring and the stop decision never depend on the model.",
        },
    ],
    limits: [
        "The panel on this page replays recorded runs. To run the loop live, install Loopr and use `loopr serve` or `loopr optimize <task.yaml>`.",
        "A prompt tuned on a handful of eval cases is only as good as those cases. Too few cases and the prompt can fit them without generalising.",
        "The demo result is one task on one model. It is not a benchmark across tasks or models.",
        "The llm_judge scorer brings model judgment back into scoring, so runs that use it are less reproducible than the four rule-based scorers.",
    ],
    faqs: [
        {
            question: "How is Loopr different from MLflow, Opik or LangWatch?",
            answer:
                "Those are hosted evaluation platforms with accounts and dashboards. Loopr is a small local tool: a pip install, a YAML task file, and a loop that runs offline on Ollama. It does one job, evolving a prompt against eval cases, and it is not a platform you have to adopt.",
        },
        {
            question: "Do I need an API key to run Loopr?",
            answer:
                "No. It runs on a local Ollama model by default. If you set an OpenAI or Anthropic key, it can use those as a fallback.",
        },
        {
            question: "What does a Loopr task look like?",
            answer:
                "A YAML file with a seed prompt, a scorer, an iteration budget and a list of eval cases with inputs and expected outputs. You run it with `loopr optimize <task.yaml>` and get a trace of every iteration.",
        },
        {
            question: "Can a bad rewrite break my prompt?",
            answer:
                "No. The best-scoring prompt is always kept, and if a rewrite cannot be parsed or loses the {input} placeholder, Loopr discards it and continues with the current prompt.",
        },
    ],
    related: [
        { href: "/agents", label: "All autonomous agents in the Agent Host" },
        { href: "/agents/resolvr", label: "Resolvr — self-hosted AI support agent" },
        { href: "/agents/mcpguard", label: "MCPGuard — MCP manifest security scanner" },
        { href: "/services", label: "Hire Rohit: build an AI product with evals" },
    ],
};

export async function generateMetadata(): Promise<Metadata> {
    return createAgentDetailMetadata(config);
}

export default function LooprPage() {
    return <AgentDetail config={config} />;
}
