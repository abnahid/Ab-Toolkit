
import Link from "next/link";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

const blogPosts = [
  {
    title: "The Ultimate Guide to SEO in 2024",
    description: "Everything you need to know to dominate the search rankings this year.",
    date: "July 15, 2024",
    href: "#",
  },
    {
    title: "How AI is Changing the Landscape of Content Creation",
    description: "Explore the impact of artificial intelligence on content strategies and SEO.",
    date: "July 10, 2024",
    href: "#",
  },
    {
    title: "10 Common Technical SEO Issues and How to Fix Them",
    description: "A practical guide to identifying and resolving technical SEO problems.",
    date: "July 5, 2024",
    href: "#",
  },
    {
    title: "Keyword Research for Beginners: A Step-by-Step Guide",
    description: "Learn how to find the right keywords to target for your business.",
    date: "July 1, 2024",
    href: "#",
  },
]

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight">Our Blog</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Tips, tricks, and insights on the world of SEO from AB ToolKit.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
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
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
