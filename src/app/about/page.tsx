
import { Bot, Quote, Eye, Target, CheckCircle } from 'lucide-react';
import { TweetCard } from '@/components/landing/tweet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 lg:py-32 text-center bg-secondary/50">
          <div className="container px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">About AB ToolKit</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              We are dedicated to democratizing search engine optimization through powerful, easy-to-use AI tools.
            </p>
          </div>
        </section>

        {/* Mission and Vision Section */}
         <section className="py-16 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Mission</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Empowering Your SEO Success</h2>
                        <p className="text-muted-foreground">
                           Our mission is to provide everyone, from small business owners to seasoned marketing professionals, with access to high-quality tools that can help them improve their online presence. We leverage cutting-edge AI to build a suite of tools that are both powerful and intuitive, streamlining workflows and delivering tangible results.
                        </p>
                    </div>
                     <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Vision</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">The Future of SEO is AI</h2>
                        <p className="text-muted-foreground">
                          We envision a future where AI acts as a collaborative partner in digital strategy. Our commitment is to stay at the forefront of AI innovation, continuously evolving our toolkit to not only meet the demands of today's search landscape but to anticipate and shape the future of optimization.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/20">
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
                <TweetCard id="1668408059125702661" />
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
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
      </main>
      <Footer />
    </div>
  );
}
