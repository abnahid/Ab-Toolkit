

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Bot, Zap, BarChart2, Briefcase, DraftingCompass, Building, Search, Twitter, Linkedin, Facebook, Instagram, MousePointerClick, Target, LineChart } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Footer from '@/components/layout/footer';
import Testimonial from '@/components/landing/testimonial';
import Header from '@/components/layout/header';
import { OrbitingCircles } from '@/components/ui/orbiting-circles';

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

         <section className="py-16 sm:py-24 overflow-hidden">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Integrations with your Favorite Tools
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl/relaxed">
              Connect AB ToolKit with the tools you already use to streamline your workflow.
            </p>
          </div>
          <div className="relative mt-12 flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg">
            <div className="flex items-center justify-center size-24 bg-primary/10 rounded-full text-primary">
              <Bot size={48} />
            </div>
            
            <OrbitingCircles
              className="size-12 border-none bg-secondary/80 text-secondary-foreground"
              radius={190}
              duration={20}
            >
              <Search />
            </OrbitingCircles>
            <OrbitingCircles
              className="size-12 border-none bg-secondary/80 text-secondary-foreground"
              radius={190}
              duration={20}
              delay={2}
            >
              <Twitter />
            </OrbitingCircles>
            <OrbitingCircles
              className="size-12 border-none bg-secondary/80 text-secondary-foreground"
              radius={190}
              duration={20}
              delay={4}
            >
              <Facebook />
            </OrbitingCircles>
             <OrbitingCircles
              className="size-12 border-none bg-secondary/80 text-secondary-foreground"
              radius={190}
              duration={20}
              delay={6}
            >
              <Instagram />
            </OrbitingCircles>

            <OrbitingCircles
              className="size-16 border-none bg-secondary/80 text-secondary-foreground"
              reverse
              radius={300}
              duration={30}
            >
              <Linkedin />
            </OrbitingCircles>
             <OrbitingCircles
              className="size-16 border-none bg-secondary/80 text-secondary-foreground"
              reverse
              radius={300}
              duration={30}
              delay={5}
            >
              <Zap />
            </OrbitingCircles>
             <OrbitingCircles
              className="size-16 border-none bg-secondary/80 text-secondary-foreground"
              reverse
              radius={300}
              duration={30}
              delay={10}
            >
              <MousePointerClick />
            </OrbitingCircles>
             <OrbitingCircles
              className="size-16 border-none bg-secondary/80 text-secondary-foreground"
              reverse
              radius={300}
              duration={30}
              delay={15}
            >
              <Target />
            </OrbitingCircles>
             <OrbitingCircles
              className="size-16 border-none bg-secondary/80 text-secondary-foreground"
              reverse
              radius={300}
              duration={30}
              delay={20}
            >
              <LineChart />
            </OrbitingCircles>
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

        <Testimonial />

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
      <Footer />
    </div>
  );
}
