

'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, FileCode, FileText, BarChart2, CheckSquare, Globe, Clock, Lightbulb, SearchCheck, Puzzle, Milestone, Link2, Repeat, ShieldCheck, DraftingCompass, Code, Image, Server, Rss, HelpCircle, Palette, Monitor, FileJson, Binary, Minimize, Regex, Bell, Shield, BookUser, Search, ToyBrick, Ratio, Paintbrush, ShoppingBag, Group, Link as LinkIcon, Edit, BookOpen, Crown, Linkedin, Clapperboard, Sparkles, AudioWaveform, RectangleEllipsis, Camera, UserSquare2, Shirt } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';


const toolCategories = [
    {
        name: 'AI SEO & Content Tools',
        icon: <Bot className="w-8 h-8 text-primary" />,
        tools: [
            { 
                icon: <Bot className="w-8 h-8 text-accent" />,
                title: 'Blog Generator', 
                description: 'Use AI to generate high-quality, SEO-optimized blog posts.',
                href: '/dashboard/blog-generator',
                wip: false,
                highlight: true,
            },
            { 
                icon: <Edit className="w-8 h-8 text-accent" />,
                title: 'Content Outline Generator', 
                description: 'Highly trained to give the best feedback for your content structure.',
                href: '/dashboard/content-outline-generator',
                wip: false,
                highlight: true,
            },
            { 
                icon: <Linkedin className="w-8 h-8 text-accent" />,
                title: 'LinkedIn Comment Generator', 
                description: 'Generate insightful and friendly comments for LinkedIn posts.',
                href: '/dashboard/linkedin-comment-generator',
                wip: false,
                highlight: true,
            },
            { 
                icon: <FileCode className="w-8 h-8 text-primary" />,
                title: 'XML Sitemap Generator', 
                description: 'Generate an XML sitemap for your website.',
                href: '/dashboard/sitemap-generator',
                wip: false,
            },
            { 
                icon: <FileText className="w-8 h-8 text-primary" />,
                title: 'Robots.txt Generator', 
                description: 'Create a robots.txt file to guide search engine crawlers.',
                href: '/dashboard/robots-txt-generator',
                wip: false,
            },
            { 
                icon: <Clock className="w-8 h-8 text-primary" />,
                title: 'Domain Age', 
                description: 'Find out the age of any domain.',
                href: '/dashboard/domain-age-checker',
                wip: false,
            },
            { 
                icon: <BarChart2 className="w-8 h-8 text-primary" />,
                title: 'Keyword Research', 
                description: 'Find keyword volume, difficulty, and suggestions.',
                href: '/dashboard/keyword-research',
                wip: false,
                recommended: true,
            },
            { 
                icon: <Crown className="w-8 h-8 text-primary" />,
                title: 'Keyword Rank Checker',
                description: 'Check SERP position for a keyword in Google, Yahoo & Bing.',
                href: '/dashboard/keyword-rank-checker',
                wip: false,
            },
            { 
                icon: <Globe className="w-8 h-8 text-primary" />,
                title: 'DA/PA Checker', 
                description: 'Check the Domain and Page Authority of a website.',
                href: '/dashboard/da-pa-checker',
                wip: false,
            },
            { 
                icon: <Lightbulb className="w-8 h-8 text-primary" />,
                title: 'Keyword Suggestions', 
                description: 'Get AI-powered keyword suggestions for your topic.',
                href: '/dashboard/keyword-suggestions',
                wip: false,
            },
            { 
                icon: <SearchCheck className="w-8 h-8 text-primary" />,
                title: 'Bulk Keyword Position Checker', 
                description: 'Check SERP position for multiple keywords.',
                href: '#',
                wip: true,
            },
             { 
                icon: <Puzzle className="w-8 h-8 text-primary" />,
                title: 'LSI Keyword Generator',
                description: 'Suggest Latent Semantic Indexing keywords.',
                href: '/dashboard/lsi-keyword-generator',
                wip: false,
                recommended: true,
            },
             { 
                icon: <Group className="w-8 h-8 text-primary" />,
                title: 'AI Keyword Cluster Generator',
                description: 'Group a list of keywords into thematic clusters.',
                href: '/dashboard/keyword-cluster-generator',
                wip: false,
                recommended: true,
            },
             { 
                icon: <Repeat className="w-8 h-8 text-primary" />,
                title: 'Content Paraphraser', 
                description: 'Rewrites paragraphs in various tones.',
                href: '/dashboard/content-paraphraser',
                wip: false,
            },
            { 
                icon: <Link2 className="w-8 h-8 text-primary" />,
                title: 'Broken Link Checker (Single Page)', 
                description: 'Find all 404 errors or broken links on a specific page.',
                href: '/dashboard/broken-link-checker',
                wip: false,
            },
             { 
                icon: <ShieldCheck className="w-8 h-8 text-primary" />,
                title: 'Plagiarism Checker', 
                description: 'Checks if your blog or content is unique.',
                href: '#',
                wip: true,
            },
             { 
                icon: <Server className="w-8 h-8 text-primary" />,
                title: 'SEO Audit Tool (Mini)', 
                description: 'Get a basic SEO audit for any page.',
                href: '/dashboard/seo-audit',
                wip: false,
            },
             { 
                icon: <Rss className="w-8 h-8 text-primary" />,
                title: 'Backlink Checker', 
                description: 'Check the backlink profile of a website.',
                href: '/dashboard/backlink-checker',
                wip: false,
            },
            { 
                icon: <HelpCircle className="w-8 h-8 text-primary" />,
                title: 'AI Blog Topic Generator', 
                description: 'Generate engaging blog post ideas based on a keyword.',
                href: '/dashboard/blog-topic-generator',
                wip: false,
            },
             { 
                icon: <ShoppingBag className="w-8 h-8 text-primary" />,
                title: 'AI Product Description Generator', 
                description: 'Craft compelling product descriptions with AI.',
                href: '/dashboard/product-description-generator',
                wip: false,
            },
            { 
                icon: <BookUser className="w-8 h-8 text-primary" />,
                title: 'AI FAQ Generator', 
                description: 'Generate suggested FAQ questions and answers for your product or service.',
                href: '/dashboard/faq-generator',
                wip: false,
            },
            { 
                icon: <Bell className="w-8 h-8 text-primary" />,
                title: 'Uptime Monitoring', 
                description: 'Monitor your website\'s downtime.',
                href: '#',
                wip: true,
            },
             { 
                icon: <BookOpen className="w-8 h-8 text-primary" />,
                title: 'Readability Score Checker', 
                description: 'Calculate Flesch-Kincaid reading score for your content.',
                href: '/dashboard/readability-checker',
                wip: false,
            },
        ]
    },
    {
        name: 'AI Image & Video Tools',
        icon: <Clapperboard className="w-8 h-8 text-primary" />,
        tools: [
            { 
                icon: <Sparkles className="w-8 h-8 text-primary" />,
                title: 'Generative Fill',
                description: 'Erase or add to images.',
                href: '/dashboard/generative-fill',
                wip: false,
            },
            { 
                icon: <AudioWaveform className="w-8 h-8 text-primary" />,
                title: 'Bangla TTS',
                description: 'Natural-sounding voices.',
                href: '#',
                wip: true,
            },
            { 
                icon: <RectangleEllipsis className="w-8 h-8 text-primary" />,
                title: 'Thumbnail Maker',
                description: 'For viral videos.',
                href: '/dashboard/thumbnail-maker',
                wip: false,
            },
            { 
                icon: <Camera className="w-8 h-8 text-primary" />,
                title: 'Product Photos',
                description: 'E-commerce images.',
                href: '#',
                wip: true,
            },
            { 
                icon: <Image className="w-8 h-8 text-primary" />,
                title: 'AI Image Gen',
                description: 'From text prompts.',
                href: '#',
                wip: true,
            },
            { 
                icon: <UserSquare2 className="w-8 h-8 text-primary" />,
                title: 'AI Headshots',
                description: 'Professional portraits.',
                href: '/dashboard/ai-headshots',
                wip: false,
            },
            { 
                icon: <Shirt className="w-8 h-8 text-primary" />,
                title: 'AI Clothes Changer',
                description: 'Virtual try-on.',
                href: '#',
                wip: true,
            },
            { 
                icon: <Bot className="w-8 h-8 text-primary" />,
                title: 'AI Clone',
                description: 'Create digital actors.',
                href: '#',
                wip: true,
            },
        ]
    },
    {
        name: 'Developer Toolkit',
        icon: <ToyBrick className="w-8 h-8 text-primary" />,
        tools: [
            { 
                icon: <Link2 className="w-8 h-8 text-primary" />,
                title: '404 Checker', 
                description: 'Crawl an entire website to find all 404 errors.',
                href: '/dashboard/404-checker',
                wip: false,
            },
             { 
                icon: <Paintbrush className="w-8 h-8 text-primary" />,
                title: 'Gradient Generator', 
                description: 'Create and preview beautiful CSS gradients.',
                href: '/dashboard/gradient-generator',
                wip: false,
            },
            { 
                icon: <Code className="w-8 h-8 text-primary" />,
                title: 'Meta Tag Generator', 
                description: 'Generate SEO-friendly title, meta description, and keywords.',
                href: '/dashboard/meta-tag-generator',
                wip: false,
            },
            { 
                icon: <Milestone className="w-8 h-8 text-primary" />,
                title: 'Open Graph & Twitter Card Generator', 
                description: 'Generates proper OG tags for social sharing.',
                href: '/dashboard/open-graph-generator',
                wip: false,
            },
            { 
                icon: <DraftingCompass className="w-8 h-8 text-primary" />,
                title: 'Google Rich Snippet Schema Generator', 
                description: 'Generates structured data (JSON-LD) for articles, FAQs, products, and more.',
                href: '/dashboard/rich-snippet-generator',
                wip: false,
            },
            {
                icon: <Code className="w-8 h-8 text-primary" />,
                title: 'AI Code Snippet Generator',
                description: 'Generate HTML + JS/React code from a description.',
                href: '/dashboard/code-snippet-generator',
                wip: false,
            },
            {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: 'Accessibility Checker',
                description: 'Scan and report ARIA label issues, alt text, contrast issues.',
                href: '/dashboard/accessibility-checker',
                wip: false,
            },
            { 
                icon: <Monitor className="w-8 h-8 text-primary" />,
                title: 'Responsive Checker', 
                description: 'Simulate how your website looks on different screens.',
                href: '/dashboard/responsive-checker',
                wip: false,
            },
            { 
                icon: <CheckSquare className="w-8 h-8 text-primary" />,
                title: 'Pixel Checker', 
                description: 'Check pixel length of titles and meta descriptions.',
                href: '/dashboard/pixel-checker',
                wip: false,
            },
            { 
                icon: <FileJson className="w-8 h-8 text-primary" />,
                title: 'JSON Formatter & Validator', 
                description: 'Beautify and validate any JSON input.',
                href: '/dashboard/json-formatter',
                wip: false,
            },
            { 
                icon: <Binary className="w-8 h-8 text-primary" />,
                title: 'Base64 Encoder / Decoder', 
                description: 'Encode or decode strings, images, or URLs.',
                href: '/dashboard/base64-encoder-decoder',
                wip: false,
            },
             { 
                icon: <Ratio className="w-8 h-8 text-primary" />,
                title: 'CSS Unit Converters', 
                description: 'Convert between various CSS units like px, rem, em, etc.',
                href: '/dashboard/css-unit-converter',
                wip: false,
            },
            { 
                icon: <Minimize className="w-8 h-8 text-primary" />,
                title: 'Minify & Beautify Tool', 
                description: 'Minify or beautify your HTML, CSS, and JS code.',
                href: '#',
                wip: true,
            },
            { 
                icon: <Regex className="w-8 h-8 text-primary" />,
                title: 'Regex Tester', 
                description: 'Test and debug regular expressions.',
                href: '/dashboard/regex-tester',
                wip: false,
            },
             { 
                icon: <Palette className="w-8 h-8 text-primary" />,
                title: 'Color Palette Generator', 
                description: 'Generate and preview color schemes for websites.',
                href: '/dashboard/color-palette-generator',
                wip: false,
            },
             { 
                icon: <Image className="w-8 h-8 text-primary" />,
                title: 'Image Optimizer', 
                description: 'Compress and convert images to modern formats like WebP.',
                href: '/dashboard/image-optimizer',
                wip: false,
            },
             { 
                icon: <Image className="w-8 h-8 text-primary" />,
                title: 'Favicon Generator', 
                description: 'Generate all favicon sizes from a single image.',
                href: '#',
                wip: true,
            },
            { 
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: 'HTTPS Redirect Checker', 
                description: 'Check if a domain properly redirects to HTTPS.',
                href: '/dashboard/https-redirect-checker',
                wip: false,
            },
        ]
    }
]


export default function DashboardPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleCardClick = (href: string, wip: boolean) => {
      if (!wip) {
          router.push(href);
      }
  }

  const filteredCategories = toolCategories.map(category => {
    const filteredTools = category.tools.filter(tool => 
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...category, tools: filteredTools };
  }).filter(category => category.tools.length > 0);

  const totalTools = toolCategories.reduce((acc, cat) => acc + cat.tools.length, 0);

  return (
    <div>
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold tracking-tight">AB ToolKit Dashboard</h1>
            <p className="text-lg text-muted-foreground mt-2">All your favorite SEO tools in one place.</p>
        </div>
        <div className="mb-12 max-w-lg mx-auto">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder={`Search over ${totalTools} tools...`}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border bg-secondary h-12 text-base"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>
        
        <div className="space-y-12">
            {filteredCategories.length > 0 ? filteredCategories.map((category) => (
                <div key={category.name}>
                    <div className="flex items-center gap-3 mb-6">
                        {category.icon}
                        <h2 className="text-2xl font-bold tracking-tight">{category.name}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {category.tools.map(tool => (
                             <Card 
                                key={tool.title} 
                                className={`flex flex-col transition-shadow hover:shadow-lg ${tool.wip ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                                onClick={() => handleCardClick(tool.href, !!tool.wip)}
                            >
                                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                    {tool.icon}
                                    <CardTitle>{tool.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                                     {tool.highlight && <p className="mt-2 text-xs font-semibold text-orange-600 dark:text-orange-400">✨ Highlighted as the most interesting tool! ✨</p>}
                                     {tool.recommended && <p className="mt-2 text-xs font-semibold text-orange-600 dark:text-orange-400 [text-shadow:0_0_8px_theme(colors.orange.300)]">✨ Highly Recommended! ✨</p>}
                                     {tool.wip && <p className="text-xs font-semibold text-destructive mt-2">Coming Soon!</p>}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )) : (
                 <div className="text-center col-span-full py-16">
                    <p className="text-lg text-muted-foreground">No tools found for "{searchQuery}"</p>
                </div>
            )}
        </div>
    </div>
  );
}

    

