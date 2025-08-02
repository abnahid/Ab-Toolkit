import Link from "next/link";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center bg-background sticky top-0 z-50 border-b">
        <Link href="/" className="flex items-center justify-center" prefetch={false}>
          <Bot className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-bold">SEO Toolkit</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Link href="/about" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            About Us
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Contact Us
          </Link>
          <Link href="/blog" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Blog
          </Link>
          <Button asChild>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight text-center mb-4">About Our SEO Toolkit</h1>
            <p className="text-lg text-muted-foreground text-center mb-8">
              We are dedicated to providing the best AI-powered tools to help you succeed in your SEO efforts.
            </p>
            <div className="prose dark:prose-invert max-w-none">
              <p>
                Our mission is to democratize search engine optimization. We believe that everyone, from small business
                owners to seasoned marketing professionals, should have access to high-quality tools that can help
                them improve their online presence.
              </p>
              <p>
                That's why we've leveraged the power of cutting-edge AI to build a suite of tools that are both
                powerful and easy to use. Whether you're generating content, performing keyword research, or handling
                technical SEO tasks, our toolkit is designed to streamline your workflow and deliver results.
              </p>
              <p>
                Thank you for choosing our platform. We're constantly working to improve our tools and add new features.
                If you have any feedback or suggestions, please don't hesitate to reach out to us.
              </p>
            </div>
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 ab nahid agency. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
