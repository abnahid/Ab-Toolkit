
import Link from "next/link";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight text-center mb-4">About AB ToolKit</h1>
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
      <Footer />
    </div>
  );
}
