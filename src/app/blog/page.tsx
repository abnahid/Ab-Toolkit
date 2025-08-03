
'use client';

import Link from "next/link";
import { useState } from "react";
import { Bot, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

const blogPosts = [
  {
    slug: "ultimate-guide-to-seo-2024",
    title: "The Ultimate Guide to SEO in 2024",
    description: "Everything you need to know to dominate the search rankings this year.",
    date: "July 15, 2024",
    href: "/blog/ultimate-guide-to-seo-2024",
  },
    {
    slug: "ai-changing-content-creation",
    title: "How AI is Changing the Landscape of Content Creation",
    description: "Explore the impact of artificial intelligence on content strategies and SEO.",
    date: "July 10, 2024",
    href: "/blog/ai-changing-content-creation",
  },
    {
    slug: "10-common-technical-seo-issues",
    title: "10 Common Technical SEO Issues and How to Fix Them",
    description: "A practical guide to identifying and resolving technical SEO problems.",
    date: "July 5, 2024",
    href: "/blog/10-common-technical-seo-issues",
  },
    {
    slug: "keyword-research-for-beginners",
    title: "Keyword Research for Beginners: A Step-by-Step Guide",
    description: "Learn how to find the right keywords to target for your business.",
    date: "July 1, 2024",
    href: "/blog/keyword-research-for-beginners",
  },
]

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBlogPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-16 md:py-24 lg:py-32 text-center bg-secondary/50">
            <div className="container px-4 md:px-6">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Our Blog</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Tips, tricks, and insights on the world of SEO from AB ToolKit.
                </p>
            </div>
        </section>
        
        <div className="container px-4 md:px-6 py-12 md:py-16 lg:py-20">
          <div className="mb-12 max-w-lg mx-auto">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search for a blog post..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border bg-secondary h-12 text-base"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogPosts.length > 0 ? filteredBlogPosts.map((post) => (
              <Link href={post.href} key={post.title}>
                  <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription>{post.date}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{post.description}</p>
                    </CardContent>
                  </Card>
              </Link>
            )) : (
                 <div className="text-center col-span-full py-16">
                    <p className="text-lg text-muted-foreground">No blog posts found for "{searchQuery}"</p>
                </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
