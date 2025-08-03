
import { notFound } from 'next/navigation';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const blogPosts = [
  {
    slug: "ultimate-guide-to-seo-2024",
    title: "The Ultimate Guide to SEO in 2024",
    description: "Everything you need to know to dominate the search rankings this year.",
    date: "July 15, 2024",
    content: `
        <p>The world of SEO is constantly evolving. In 2024, the focus has shifted heavily towards user experience, AI-driven content, and technical excellence. This guide will walk you through the essential pillars of a successful SEO strategy for this year and beyond.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">1. Understanding User Intent</h3>
        <p>Gone are the days of simple keyword matching. Google's algorithms are smarter than ever, prioritizing content that truly satisfies a user's query. This means you need to understand the 'why' behind the search. Is the user looking for information, a product to buy, or a comparison? Tailor your content to meet that specific need.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">2. The Rise of AI in Content Creation</h3>
        <p>AI tools, like the ones in AB ToolKit, have become indispensable for content creators. They can help you generate ideas, write drafts, and optimize for SEO at scale. However, the key is to use AI as a collaborator, not a replacement. Always add your unique insights and human touch to the content.</p>
        <h3 class="text-2xl font-bold mt-8 mb-4">3. Technical SEO is Non-Negotiable</h3>
        <p>A solid technical foundation is crucial. This includes:</p>
        <ul class="list-disc list-inside space-y-2 my-4">
            <li><strong>Page Speed:</strong> Your site must load quickly, especially on mobile devices.</li>
            <li><strong>Mobile-First Indexing:</strong> Ensure your site is perfectly optimized for mobile users.</li>
            <li><strong>Structured Data:</strong> Use schema markup to help search engines understand your content and display rich snippets.</li>
            <li><strong>Core Web Vitals:</strong> Focus on providing a stable, responsive, and visually pleasing user experience.</li>
        </ul>
        <p>By focusing on these key areas, you'll be well on your way to climbing the search rankings in 2024.</p>
    `
  },
  {
    slug: "ai-changing-content-creation",
    title: "How AI is Changing the Landscape of Content Creation",
    description: "Explore the impact of artificial intelligence on content strategies and SEO.",
    date: "July 10, 2024",
    content: "<p>Content to be added soon.</p>"
  },
  {
    slug: "10-common-technical-seo-issues",
    title: "10 Common Technical SEO Issues and How to Fix Them",
    description: "A practical guide to identifying and resolving technical SEO problems.",
    date: "July 5, 2024",
    content: "<p>Content to be added soon.</p>"
  },
  {
    slug: "keyword-research-for-beginners",
    title: "Keyword Research for Beginners: A Step-by-Step Guide",
    description: "Learn how to find the right keywords to target for your business.",
    date: "July 1, 2024",
    content: "<p>Content to be added soon.</p>"
  },
];

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <article>
                <header className="mb-8 text-center">
                    <p className="text-primary font-semibold">{post.date}</p>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2">{post.title}</h1>
                    <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
                </header>
                <div 
                    className="prose dark:prose-invert lg:prose-xl max-w-none mx-auto"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                 />
            </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
