import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { ComponentType } from "react";
import { getDictionary } from "@/lib/i18n";
import {
    createPageMetadata,
    generateBreadcrumbSchema,
    generateFAQSchema,
    generateTechArticleSchema,
    SITE_CONFIG,
} from "@/lib/seo-config";
import type { Metadata } from "next";

/**
 * Shared layout for the agent detail pages that have no bespoke page of their
 * own (Loopr, MCPGuard, Cadence). Resolvr and Chainlens keep their hand-written
 * pages; this mirrors their section order and `rel-*` classes.
 */
export interface AgentDetailConfig {
    /** Short product name, e.g. "Loopr". */
    name: string;
    /** Bare path, e.g. "/agents/loopr". */
    path: string;
    repoUrl: string;
    datePublished: string;
    dateModified: string;
    /** Human-readable form of dateModified, e.g. "November 28, 2026". */
    dateLabel: string;
    seoTitle: string;
    seoDescription: string;
    keywords: string[];
    /** One-paragraph definition: page lead, first FAQ answer and schema description. */
    definition: string;
    eyebrow: string;
    headline: string;
    applicationCategory: string;
    operatingSystem: string;
    featureList: string[];
    Demo: ComponentType;
    demoTitle: string;
    demoDescription: string;
    checksTitle: string;
    checksDescription: string;
    checkGroups: { title: string; items: { name: string; desc: string }[] }[];
    stepsTitle: string;
    stepsDescription: string;
    steps: { title: string; tag: string; body: string }[];
    evalTitle: string;
    evalPoints: { label: string; body: string }[];
    limits: string[];
    /** The first FAQ ("What is X?") is added automatically from `definition`. */
    faqs: { question: string; answer: string }[];
    related: { href: string; label: string }[];
}

export function createAgentDetailMetadata(config: AgentDetailConfig): Metadata {
    const meta = createPageMetadata(config.seoTitle, config.seoDescription, config.path, { translated: false });
    return {
        ...meta,
        keywords: config.keywords,
        authors: [{ name: "Rohit Raj", url: SITE_CONFIG.url }],
        openGraph: {
            ...meta.openGraph,
            type: "article",
            publishedTime: config.datePublished,
            modifiedTime: config.dateModified,
            authors: [SITE_CONFIG.url],
            tags: config.keywords,
        },
    };
}

export default async function AgentDetail({ config }: { config: AgentDetailConfig }) {
    const dict = await getDictionary();
    const { Demo } = config;
    const pageUrl = `${SITE_CONFIG.url}${config.path}`;
    const faqs = [{ question: `What is ${config.name}?`, answer: config.definition }, ...config.faqs];

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: `${SITE_CONFIG.url}` },
        { name: "AI Agents", url: `${SITE_CONFIG.url}/agents` },
        { name: config.name, url: pageUrl },
    ]);

    const softwareSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: config.name,
        alternateName: config.headline,
        description: config.definition,
        applicationCategory: config.applicationCategory,
        operatingSystem: config.operatingSystem,
        url: pageUrl,
        codeRepository: config.repoUrl,
        isAccessibleForFree: true,
        author: { "@type": "Person", name: SITE_CONFIG.author.name, url: SITE_CONFIG.url },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        keywords: config.keywords.join(", "),
        featureList: config.featureList,
    };

    const faqSchema = generateFAQSchema(faqs);
    const techArticleSchema = generateTechArticleSchema({
        headline: config.headline,
        description: config.seoDescription,
        path: config.path,
        datePublished: config.datePublished,
        dateModified: config.dateModified,
        keywords: config.keywords,
        proficiencyLevel: "Intermediate",
    });

    return (
        <>
            <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(techArticleSchema)}</script>

            <Header dict={dict.common} />
            <main id="main">
                <section className="rel-hero">
                    <div className="container">
                        <nav className="rel-breadcrumb" aria-label="Breadcrumb">
                            <Link href={"/"}>Home</Link>
                            <span aria-hidden="true">→</span>
                            <Link href={`/agents`}>AI Agents</Link>
                            <span aria-hidden="true">→</span>
                            <span className="rel-breadcrumb-current">{config.name}</span>
                        </nav>
                        <span className="rel-eyebrow">{config.eyebrow}</span>
                        <h1 className="rel-headline">{config.headline}</h1>
                        <p className="rel-lead">{config.definition}</p>
                        <div className="rel-byline">
                            <span>By <Link href={`/about`}>Rohit Raj</Link></span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={config.dateModified}>Last updated {config.dateLabel}</time>
                        </div>
                        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
                            <a href="#try" className="btn btn-primary">Try it live ↓</a>
                            <a href={config.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">View on GitHub</a>
                        </div>
                    </div>
                </section>

                <section className="rel-section rel-section-alt" id="try">
                    <div className="container" style={{ maxWidth: 980 }}>
                        <div className="section-header">
                            <h2 className="section-title">{config.demoTitle}</h2>
                            <p className="section-description">{config.demoDescription}</p>
                        </div>
                        <Demo />
                    </div>
                </section>

                <section className="rel-section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">{config.checksTitle}</h2>
                            <p className="section-description">{config.checksDescription}</p>
                        </div>
                        <div className="rel-grid-2">
                            {config.checkGroups.map((group) => (
                                <article key={group.title} className="rel-card">
                                    <h3 className="rel-card-title">{group.title}</h3>
                                    <ul className="rel-metric-list">
                                        {group.items.map((item) => (
                                            <li key={item.name}><strong>{item.name}</strong> — {item.desc}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rel-section rel-section-alt">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">{config.stepsTitle}</h2>
                            <p className="section-description">{config.stepsDescription}</p>
                        </div>
                        <div className="rel-grid-2">
                            {config.steps.map((step) => (
                                <article key={step.title} className="rel-card">
                                    <h3 className="rel-card-title">{step.title}</h3>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono, monospace)" }}>{step.tag}</p>
                                    <p>{step.body}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rel-section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">{config.evalTitle}</h2>
                        </div>
                        <ul className="rel-metric-list" style={{ maxWidth: 820 }}>
                            {config.evalPoints.map((point) => (
                                <li key={point.label}><strong>{point.label}</strong> — {point.body}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="rel-section rel-section-alt">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">Limits, stated plainly</h2>
                        </div>
                        <ul className="rel-metric-list" style={{ maxWidth: 820 }}>
                            {config.limits.map((limit) => (
                                <li key={limit}>{limit}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="rel-section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">Frequently Asked Questions</h2>
                        </div>
                        <div className="rel-faq">
                            {faqs.map((faq) => (
                                <details key={faq.question} className="rel-faq-item">
                                    <summary>{faq.question}</summary>
                                    <p>{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rel-section rel-section-alt">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">Related</h2>
                        </div>
                        <ul className="rel-related">
                            {config.related.map((link) => (
                                <li key={link.href}><Link href={`${link.href}`}>{link.label} →</Link></li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="rel-back-nav">
                    <div className="container">
                        <Link href={`/agents`} className="btn btn-secondary">← Back to the Agent Host</Link>
                    </div>
                </section>
            </main>
            <Footer dict={dict.common} />
        </>
    );
}
