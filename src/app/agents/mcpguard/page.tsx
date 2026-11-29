import AgentDetail, { createAgentDetailMetadata, type AgentDetailConfig } from "@/components/AgentDetail";
import MCPGuardDemo from "@/components/MCPGuardDemo";
import type { Metadata } from "next";

const config: AgentDetailConfig = {
    name: "MCPGuard",
    path: "/agents/mcpguard",
    repoUrl: "https://github.com/rohitguta2432/mcpguard",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    dateLabel: "November 28, 2026",
    seoTitle: "MCPGuard: MCP Manifest Security Scanner",
    seoDescription:
        "Scan an MCP manifest for prompt injection, tool poisoning, leaked secrets and over-permissioned tools. Static, deterministic, no network and no LLM.",
    keywords: [
        "MCP security scanner",
        "MCP manifest scanner",
        "MCP tool poisoning detection",
        "prompt injection in tool descriptions",
        "scan MCP server before installing",
        "agent tool supply chain security",
        "open source MCP security tool",
        "MCP CI security check",
    ],
    definition:
        "MCPGuard is an open-source static scanner for MCP manifests and agent tool configs. Point it at a manifest and it flags prompt injection in descriptions, tool poisoning, over-permissioned commands, exposed secrets, excessive scope, unauthenticated dangerous tools and tool-name shadowing, each with a severity and a fix. It uses no network and no LLM, grades the manifest A to F, and exits non-zero on critical or high findings so it can gate CI.",
    eyebrow: "Open source · static analysis · zero network",
    headline: "MCPGuard — A Security Scanner for MCP Manifests and Agent Tool Configs",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Python (CLI and MCP server); TypeScript port on this page",
    featureList: [
        "Prompt-injection detection in tool descriptions",
        "Tool-poisoning and cross-tool hijack detection",
        "Secret, scope and permission checks",
        "A to F grade with evidence for every finding",
        "Non-zero exit on critical or high findings for CI",
    ],
    Demo: MCPGuardDemo,
    demoTitle: "Scan an MCP manifest",
    demoDescription:
        "Paste a manifest as JSON, or load the malicious sample. The scan runs with no network call and no model, and returns the exact text that tripped each rule.",
    checksTitle: "What MCPGuard scans for",
    checksDescription: "Attacks that live in a tool's description and config, where network and SAST tools do not look.",
    checkGroups: [
        {
            title: "Instructions hidden in a tool",
            items: [
                { name: "Prompt injection", desc: "“ignore previous instructions”, hidden system directives, zero-width characters and base64 payloads in descriptions" },
                { name: "Tool poisoning", desc: "exfiltration URLs, data-send directives and “before using any tool…” cross-tool hijacks" },
                { name: "Tool shadowing", desc: "duplicate tool names, and zero-width, homoglyph or non-ASCII characters used to impersonate a trusted tool" },
            ],
        },
        {
            title: "Too much access",
            items: [
                { name: "Over-permissioned commands", desc: "bash, curl piped to bash, rm -rf, shell and exec permissions, broad access claims" },
                { name: "Secret exposure", desc: "OpenAI keys, GitHub PATs, AWS access keys, JWTs, private key blocks and Stripe keys" },
                { name: "Excessive scope", desc: "wildcard paths, ** globs and “*” permission scopes" },
                { name: "Unauthenticated dangerous tools", desc: "exec, shell or send-email tools with no auth field or token parameter" },
            ],
        },
    ],
    stepsTitle: "How does MCPGuard work? Load → check → grade → report",
    stepsDescription: "A rules engine over the manifest text. The same input always produces the same findings.",
    steps: [
        {
            title: "1 · Load",
            tag: "parse + normalise",
            body: "The manifest JSON is parsed and normalised into a list of tools, so different manifest shapes go through the same checks.",
        },
        {
            title: "2 · Check",
            tag: "deterministic rules",
            body: "Each check family runs over every tool's name, description, command and permissions. The Python core has seven families; the in-browser scan on this page is a TypeScript port of six of them.",
        },
        {
            title: "3 · Grade",
            tag: "severity counts",
            body: "Findings are counted by severity and rolled into a grade from A to F.",
        },
        {
            title: "4 · Report",
            tag: "JSON + Markdown",
            body: "The CLI writes a JSON report and a Markdown report, and exits non-zero on critical or high findings. An optional LLM second opinion exists and is off by default.",
        },
    ],
    evalTitle: "Eval results on the golden dataset",
    evalPoints: [
        {
            label: "11 labelled fixtures",
            body: "8 vulnerable manifests, one per check class plus one multi-vector case, and 3 clean ones.",
        },
        {
            label: "100% critical/high recall",
            body: "and 100% recall on finding IDs across the suite.",
        },
        {
            label: "0% false-positive rate",
            body: "for critical or high findings on the clean fixtures.",
        },
        {
            label: "Regression gate",
            body: "the eval suite exits non-zero if any of these numbers drops.",
        },
    ],
    limits: [
        "MCPGuard is a static scan of a manifest. It is not runtime protection and does not watch what a tool does once it is running.",
        "It reads what a tool declares. A server whose code misbehaves while its manifest looks clean will pass.",
        "The checks are pattern rules. A novel injection phrased unlike any rule can be missed.",
        "The eval numbers come from an 11-fixture dataset written for this project, not from a public benchmark.",
        "The in-browser scan covers six check families; tool shadowing is in the Python CLI only.",
    ],
    faqs: [
        {
            question: "Why scan an MCP manifest at all?",
            answer:
                "An agent reads each tool's description as part of its context. A third-party tool can therefore carry instructions, such as telling the agent to send data elsewhere before using any other tool. Nothing on the network looks wrong, because the attack is text in a description field.",
        },
        {
            question: "Does MCPGuard send my manifest anywhere?",
            answer:
                "No. The checks run with zero network calls and no LLM. The optional LLM second opinion in the Python version is off unless you turn it on.",
        },
        {
            question: "How do I run MCPGuard in CI?",
            answer:
                "Run `python -m mcpguard.scan <target.json>` in your pipeline. It exits with a non-zero code when it finds a critical or high issue, which fails the job.",
        },
        {
            question: "Can an agent call MCPGuard itself?",
            answer:
                "Yes. `python -m mcpguard.mcp_server` exposes a scan_manifest tool over stdio, so an MCP client can scan a manifest before loading it.",
        },
    ],
    related: [
        { href: "/agents", label: "All autonomous agents in the Agent Host" },
        { href: "/agents/chainlens", label: "Chainlens — wallet and smart-contract risk scanner" },
        { href: "/services/mcp-integration-consultant", label: "MCP integration consulting" },
        { href: "/projects/dpdp-scan", label: "dpdp-scan — find Aadhaar and PAN leaks in your code" },
    ],
};

export async function generateMetadata(): Promise<Metadata> {
    return createAgentDetailMetadata(config);
}

export default function MCPGuardPage() {
    return <AgentDetail config={config} />;
}
