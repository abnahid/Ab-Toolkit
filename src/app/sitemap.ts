
import { MetadataRoute } from 'next'
 
const blogPosts = [
  { slug: "ultimate-guide-to-seo-2024" },
  { slug: "ai-changing-content-creation" },
  { slug: "10-common-technical-seo-issues" },
  { slug: "keyword-research-for-beginners" },
];

const staticPages = [
  "",
  "/about",
  "/blog",
  "/contact",
  "/dashboard",
  "/pricing",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ab-toolkit.vercel.app';

  const postUrls = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const staticUrls = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: page === "" ? 1.0 : 0.9,
  }));


  return [
    ...staticUrls,
    ...postUrls
  ];
}
