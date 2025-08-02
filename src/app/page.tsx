import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Bot, Zap, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
       <header className="px-4 lg:px-6 h-14 flex items-center bg-background sticky top-0 z-50 border-b">
        <Link href="/" className="flex items-center justify-center" prefetch={false}>
          <Bot className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-bold">AB ToolKit</span>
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
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary font-headline">
                    The Ultimate AI-Powered SEO Suite: AB ToolKit
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Elevate your digital strategy with a full suite of AI tools for content generation, keyword research, technical SEO, and more.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/dashboard">
                      Explore All Tools
                    </Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="Hero"
                data-ai-hint="seo analytics dashboard"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
              />
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">A Suite of Powerful SEO Tools</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Leverage the power of AI to streamline your SEO workflow, conduct in-depth research, and create content that ranks.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
              <div className="grid gap-1">
                <div className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold">Content Generation</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Create high-quality, SEO-optimized blog posts, titles, and meta descriptions in minutes.
                </p>
              </div>
              <div className="grid gap-1">
                <div className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold">Technical SEO</h3>
                </div>
                 <p className="text-sm text-muted-foreground">
                  Generate sitemaps, robots.txt files, and perform other technical checks.
                </p>
              </div>
              <div className="grid gap-1">
                 <div className="flex items-center gap-2">
                    <BarChart2 className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold">AI Keyword Research</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Discover high-potential keywords and analyze their difficulty to inform your content strategy.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Trusted by SEO Professionals</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  See what our users are saying about AB ToolKit.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="female portrait" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Jane Doe</CardTitle>
                      <CardDescription>Digital Marketer</CardDescription>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">"The AI Blog Generator is a game-changer. I'm creating high-quality content in a fraction of the time. Highly recommended!"</p>
                </CardContent>
              </Card>
              <Card>
                 <CardContent className="p-6">
                   <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="male portrait" />
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">John Smith</CardTitle>
                      <CardDescription>SEO Specialist</CardDescription>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">"I use the Keyword Research tool daily. The difficulty scores and suggestions are incredibly accurate and have shaped our entire content strategy."</p>
                 </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="female developer" />
                      <AvatarFallback>SM</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Sarah Miller</CardTitle>
                      <CardDescription>Web Developer</CardDescription>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">"The technical SEO tools like the Sitemap and Robots.txt generators are so easy to use and save me a ton of time on every project."</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
             <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Have questions? We have answers.
                </p>
              </div>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What is AB ToolKit?</AccordionTrigger>
                  <AccordionContent>
                    AB ToolKit is a comprehensive suite of AI-powered SEO tools designed to help digital marketers, content creators, and web developers improve their website's search engine performance.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Are the tools free to use?</AccordionTrigger>
                  <AccordionContent>
                    Yes, our core tools are available for free. Some advanced features or higher usage limits might require a subscription in the future, but our goal is to provide powerful, accessible tools to everyone.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>How does the AI content generation work?</AccordionTrigger>
                  <AccordionContent>
                    We use state-of-the-art generative AI models. You provide a topic, keywords, and a desired tone, and our AI crafts a well-structured, SEO-friendly blog post or other content based on your input.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Can I trust the data from the keyword research tool?</AccordionTrigger>
                  <AccordionContent>
                    Our AI analyzes multiple data points to estimate keyword difficulty and searcher intent, providing a strong directional guide for your SEO strategy. While it's a powerful research assistant, we always recommend combining its insights with your own market knowledge.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

         <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Revolutionize Your SEO?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Dive into our dashboard and experience the power of AI-driven SEO.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button asChild size="lg" className="w-full">
                <Link href="/dashboard">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>


      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 AB ToolKit. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/about" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            About Us
          </Link>
           <Link href="/contact" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Contact Us
          </Link>
          <Link href="/blog" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Blog
          </Link>
        </nav>
      </footer>
    </div>
  );
}
    