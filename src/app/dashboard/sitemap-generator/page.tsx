"use client";

import React, { useState, useTransition } from "react";
import { generateSitemap } from "@/ai/flows/generate-sitemap";
import type { GenerateSitemapInput } from "@/ai/flows/generate-sitemap";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoaderCircle, FileText, Wand2, Copy, PlusCircle, Trash2, Download } from "lucide-react";

type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
};

export default function SitemapGeneratorPage() {
  const [urls, setUrls] = useState<SitemapUrl[]>([
    { loc: "https://example.com/", lastmod: new Date().toISOString().split('T')[0], changefreq: 'daily', priority: 1.0 },
    { loc: "https://example.com/about", lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.8 },
  ]);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleUrlChange = (index: number, field: keyof SitemapUrl, value: string | number) => {
    const newUrls = [...urls];
    if (typeof newUrls[index][field] === 'number') {
        newUrls[index][field] = Number(value) as any;
    } else {
        (newUrls[index] as any)[field] = value;
    }
    setUrls(newUrls);
  };

  const addUrl = () => {
    setUrls([...urls, { loc: "", changefreq: 'weekly', priority: 0.5 }]);
  };

  const removeUrl = (index: number) => {
    const newUrls = urls.filter((_, i) => i !== index);
    setUrls(newUrls);
  };

  const handleGenerate = () => {
    const validUrls = urls.filter(url => url.loc.trim() !== '');
    if (validUrls.length === 0) {
        toast({
            variant: 'destructive',
            title: 'No URLs provided',
            description: 'Please add at least one URL to generate a sitemap.'
        });
        return;
    }

    startGenerating(async () => {
      setGeneratedContent(null);
      try {
        const result = await generateSitemap({ urls: validUrls });
        setGeneratedContent(result.sitemapContent);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error generating sitemap",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `Sitemap content has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy content.`
      })
    })
  }
  
  const handleDownload = () => {
    if (!generatedContent) return;
    const blob = new Blob([generatedContent], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>XML Sitemap Generator</CardTitle>
            <CardDescription>
              Add your site's URLs to generate a valid XML sitemap.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {urls.map((url, index) => (
              <Card key={index} className="p-4 space-y-3 relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => removeUrl(index)}>
                    <Trash2 className="h-4 w-4 text-destructive"/>
                </Button>
                <div className="space-y-2">
                    <Label htmlFor={`url-loc-${index}`}>URL Location</Label>
                    <Input
                        id={`url-loc-${index}`}
                        placeholder="https://example.com/my-page"
                        value={url.loc}
                        onChange={(e) => handleUrlChange(index, 'loc', e.target.value)}
                        disabled={isGenerating}
                        type="url"
                    />
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor={`url-lastmod-${index}`}>Last Modified</Label>
                        <Input
                            id={`url-lastmod-${index}`}
                            value={url.lastmod || ''}
                            onChange={(e) => handleUrlChange(index, 'lastmod', e.target.value)}
                            disabled={isGenerating}
                            type="date"
                        />
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor={`url-priority-${index}`}>Priority</Label>
                        <Input
                            id={`url-priority-${index}`}
                            value={url.priority || ''}
                            onChange={(e) => handleUrlChange(index, 'priority', e.target.value)}
                            disabled={isGenerating}
                            type="number"
                            min="0.0"
                            max="1.0"
                            step="0.1"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`url-changefreq-${index}`}>Change Frequency</Label>
                    <Select value={url.changefreq} onValueChange={(value) => handleUrlChange(index, 'changefreq', value)} disabled={isGenerating}>
                        <SelectTrigger id={`url-changefreq-${index}`}>
                            <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="always">Always</SelectItem>
                            <SelectItem value="hourly">Hourly</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="yearly">Yearly</SelectItem>
                            <SelectItem value="never">Never</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              </Card>
            ))}
             <Button onClick={addUrl} variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" /> Add URL
            </Button>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Sitemap
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating your sitemap...</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedContent && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your sitemap content will appear here</h3>
                        <p className="text-muted-foreground">Add your URLs on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedContent && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Generated sitemap.xml</CardTitle>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedContent)}>
                                    <Copy/>
                                </Button>
                                <Button variant="ghost" size="icon" onClick={handleDownload}>
                                    <Download/>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Textarea readOnly value={generatedContent} className="h-96 font-mono text-xs bg-secondary" />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
