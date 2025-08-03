

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot, Zap, BarChart2, DraftingCompass, FileText, Globe } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/layout/footer';
import Testimonial from '@/components/landing/testimonial';
import Header from '@/components/layout/header';
import { TweetCard } from '@/components/landing/tweet';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="relative z-10 text-center py-16 sm:py-24 px-4 overflow-hidden">
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-[40rem] h-[40rem] bg-gradient-to-tr from-primary/20 to-transparent opacity-20 dark:opacity-10 rounded-full blur-3xl" />
            </div>
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 pointer-events-none">
                <div className="w-[40rem] h-[40rem] bg-gradient-to-bl from-primary/20 to-transparent opacity-20 dark:opacity-10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto relative z-20">
              <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
                AB ToolKit
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                You&apos;ve never seen SEO tools this{" "}
                <span className="text-primary">fast before</span>
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
                Gain a competitive edge using our expert AI tools and insights to efficiently manage your SEO and enhance your online presence.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Get started - for free</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/about">Discover AB ToolKit</Link>
                </Button>
              </div>
            </div>
        </section>
        
        <section className="py-12 sm:py-16 lg:py-20">
            <div className="container px-4 mx-auto">
                <div className="text-center">
                    <p className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
                        Trusted by the world&apos;s best companies
                    </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-3 lg:grid-cols-5">
                    <div className="flex items-center justify-center">
                        <span className="text-muted-foreground/60 text-2xl font-bold">MAWL</span>
                    </div>
                     <div className="flex items-center justify-center">
                        <span className="text-muted-foreground/60 text-xl font-semibold">SERENA</span>
                    </div>
                     <div className="flex items-center justify-center">
                        <span className="text-muted-foreground/60 text-2xl font-bold">SAPROX</span>
                    </div>
                     <div className="flex items-center justify-center">
                        <span className="text-muted-foreground/60 text-xl font-semibold">ANALOG</span>
                    </div>
                     <div className="flex items-center justify-center">
                        <span className="text-muted-foreground/60 text-2xl font-bold">HELENA</span>
                    </div>
                </div>
            </div>
        </section>

        <section className="container mx-auto px-4 space-y-6 bg-slate-50 dark:bg-slate-900/20 py-8 md:py-12 lg:py-20 rounded-lg">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl">Features</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Our toolkit is packed with features to help you analyze, optimize, and create content that performs. Personalize your workflow and gain an edge with AI-powered insights.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <Bot className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">AI Content Generation</h3>
                  <p className="text-sm text-muted-foreground">Generate blog posts, meta descriptions, and more with our powerful AI.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <Zap className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">Technical SEO</h3>
                  <p className="text-sm text-muted-foreground">Create sitemaps, check for broken links, and analyze technical issues.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <BarChart2 className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">Keyword Research</h3>
                  <p className="text-sm text-muted-foreground">Discover new keywords, analyze difficulty, and cluster them by topic.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <DraftingCompass className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">Developer Tools</h3>
                  <p className="text-sm text-muted-foreground">Generate structured data, code snippets, and optimize images for the web.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <FileText className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">On-Page Analysis</h3>
                  <p className="text-sm text-muted-foreground">Get a mini SEO audit for any URL, checking titles, headers, and more.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="select-none transition-shadow hover:shadow-lg">
              <CardContent className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <Globe className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">Domain Authority</h3>
                  <p className="text-sm text-muted-foreground">Check the Domain and Page Authority of any website to gauge its strength.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Testimonial />
        
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                 <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What people are saying</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Real stories from real developers and marketers who use AB ToolKit.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2">
                <TweetCard id="1750205428678713506" />
                <TweetCard id="1718303985575285159" />
                <TweetCard id="1818308534423228588" />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/20">
          <div className="container px-4 md:px-6">
             <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Got questions? We've got answers. Here are some of the most common questions we get.
                </p>
              </div>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-card border rounded-lg">
                  <AccordionTrigger className="px-6 text-lg">What is AB ToolKit?</AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    AB ToolKit is a comprehensive suite of AI-powered SEO tools designed to help digital marketers, content creators, and web developers improve their website's search engine performance.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="bg-card border rounded-lg">
                  <AccordionTrigger className="px-6 text-lg">Are the tools free to use?</AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    Yes, our core tools are available for free. Some advanced features or higher usage limits might require a subscription in the future, but our goal is to provide powerful, accessible tools to everyone.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="bg-card border rounded-lg">
                  <AccordionTrigger className="px-6 text-lg">How does the AI content generation work?</AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    We use state-of-the-art generative AI models. You provide a topic, keywords, and a desired tone, and our AI crafts a well-structured, SEO-friendly blog post or other content based on your input.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="bg-card border rounded-lg">
                  <AccordionTrigger className="px-6 text-lg">Can I trust the data from the keyword research tool?</AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    Our AI analyzes multiple data points to estimate keyword difficulty and searcher intent, providing a strong directional guide for your SEO strategy. While it's a powerful research assistant, we always recommend combining its insights with your own market knowledge.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-5" className="bg-card border rounded-lg">
                  <AccordionTrigger className="px-6 text-lg">How do I get started?</AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    It's simple! Just click the "Get Started" button on our homepage to head to the dashboard. No sign-up is required to start using our free tools.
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
      <Footer />
    </div>
  );
}
