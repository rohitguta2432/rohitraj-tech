/** Curated reading paths: one intent per article; shared posts can bridge topics.
 *  `code` is the route's three-letter board code on /notes. */
export const blogTopics = [
  {
    id: 'fde', code: 'FDE', name: 'Forward deployed engineering',
    description: 'Understand the role, choose an engagement and define what delivery includes.',
    articles: ['what-does-a-forward-deployed-engineer-do-2026', 'ai-project-delivery-roadmap', 'fractional-forward-deployed-engineer-engagement-model-2026', 'fde-vs-solutions-engineer-vs-consultant-2026'],
    services: [{ label: 'Hire an FDE', href: '/services/forward-deployed-engineer' }, { label: 'Fractional FDE engagement', href: '/services/fractional-forward-deployed-engineer' }],
    project: { label: 'StellarMIND: chat-to-SQL', href: '/projects/stellarmind' },
  },
  {
    id: 'ai-engineering', code: 'AIE', name: 'AI engineering',
    description: 'Scope useful AI features, integrate existing systems and agree on acceptance tests.',
    articles: ['ai-project-delivery-roadmap', 'how-to-integrate-ai-existing-business-app', 'rag-evaluation-harness-retrieval-permissions', 'ai-generated-code-anti-patterns-fixes-2026'],
    services: [{ label: 'Work with an AI engineer', href: '/services/fractional-ai-engineer' }],
    project: { label: 'StellarMIND architecture', href: '/projects/stellarmind' },
  },
  {
    id: 'ai-consulting', code: 'AIC', name: 'AI consulting',
    description: 'Make build decisions, assess delivery risks and budget a bounded implementation.',
    articles: ['ai-project-delivery-roadmap', 'rag-implementation-cost-worked-budget', 'how-to-integrate-ai-existing-business-app', 'founding-engineer-vs-fractional-cto'],
    services: [{ label: 'AI delivery consulting', href: '/services/fractional-ai-engineer' }, { label: 'MCP integration consulting', href: '/services/mcp-integration-consultant' }],
    project: { label: 'Review the project portfolio', href: '/projects' },
  },
  {
    id: 'rag', code: 'RAG', name: 'RAG systems',
    description: 'Build retrieval over your data, evaluate access boundaries and model operating costs.',
    articles: ['rag-evaluation-harness-retrieval-permissions', 'rag-implementation-cost-worked-budget', 'rag-for-sql', 'pinecone-vs-qdrant-vs-pgvector-india-rag-mvp-2026', 'hybrid-search-for-rag-when-vector-search-is-not-enough', 'rag-chunking-strategy-chunk-size-and-overlap', 'rag-reranking-when-to-add-a-reranker', 'rag-vs-long-context-window-when-to-skip-retrieval'],
    services: [{ label: 'Discuss a RAG implementation', href: '/services/fractional-ai-engineer' }],
    project: { label: 'StellarMIND: RAG for SQL', href: '/projects/stellarmind' },
  },
] as const;

export function getPostTopics(slug: string) {
  return blogTopics.filter((topic) => (topic.articles as readonly string[]).includes(slug));
}
