import { getDictionary } from "@/lib/i18n";
import { createPageMetadata, generateCollectionPageSchema, SITE_CONFIG } from "@/lib/seo-config";
import { blogPosts } from "@/data/blog-posts";
import type { Metadata } from "next";
import NotesPageClient from "./NotesPageClient";


export async function generateMetadata(): Promise<Metadata> {
    return createPageMetadata(
        'AI Engineering Guides: FDE, RAG and AI Agents',
        'Explore worked examples of AI agent deployment, RAG evaluation and model costs. Compare hiring a forward deployed engineer with a freelance AI engineer.',
        '/notes'
            );
}

export default async function NotesPage() {
    const dict = await getDictionary();

    const collectionSchema = generateCollectionPageSchema({
        name: dict.meta.notes.title,
        description: dict.meta.notes.description,
        url: `${SITE_CONFIG.url}/notes`,
        items: blogPosts.map((p) => ({
            name: p.title,
            url: `${SITE_CONFIG.url}/notes/${p.slug}`,
        })),
    });
    const collectionJson = JSON.stringify(collectionSchema);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: collectionJson }}
            />
            <NotesPageClient commonDict={dict.common} />
        </>
    );
}
