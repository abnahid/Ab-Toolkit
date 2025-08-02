'use client';
import { useRouter } from 'next/navigation';
import { Bot, FileCode, FileText, BarChart2, CheckSquare, Globe, Clock, Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';


const tools = [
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
        icon: <Bot className="w-8 h-8 text-accent" />,
        title: 'Blog Generator', 
        description: 'Use AI to generate high-quality, SEO-optimized blog posts.',
        href: '/dashboard/blog-generator',
        wip: false,
        highlight: true,
    },
    { 
        icon: <CheckSquare className="w-8 h-8 text-primary" />,
        title: 'Pixel Checker', 
        description: 'Check pixel length of titles and meta descriptions.',
        href: '/dashboard/pixel-checker',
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
    },
    { 
        icon: <Globe className="w-8 h-8 text-primary" />,
        title: 'DA/PA Checker', 
        description: 'Check the Domain and Page Authority of a website.',
        href: '#',
        wip: true,
    },
    { 
        icon: <Lightbulb className="w-8 h-8 text-primary" />,
        title: 'Keyword Suggestions', 
        description: 'Get AI-powered keyword suggestions for your topic.',
        href: '/dashboard/keyword-suggestions',
        wip: false,
    },
    { 
        icon: <FileCode className="w-8 h-8 text-primary" />,
        title: 'Sitemap Generator', 
        description: 'Automatically generate a proper sitemap for any website.',
        href: '#',
        wip: true,
    },
]


export default function DashboardPage() {
  const router = useRouter();

  const handleCardClick = (href: string, wip: boolean) => {
      if (!wip) {
          router.push(href);
      }
  }

  return (
    <div>
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight">SEO Toolkit Dashboard</h1>
            <p className="text-lg text-muted-foreground mt-2">All your favorite SEO tools in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => (
                 <Card 
                    key={tool.title} 
                    className={`shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col ${tool.wip ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                    onClick={() => handleCardClick(tool.href, !!tool.wip)}
                >
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        {tool.icon}
                        <CardTitle>{tool.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                         {tool.highlight && <p className="text-xs text-accent mt-2">✨ Highlighted as the most interesting tool! ✨</p>}
                         {tool.wip && <p className="text-xs font-semibold text-destructive mt-2">Coming Soon!</p>}
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
  );
}
