"use client";

import React, { useState, useTransition } from "react";
import { generateRobotsTxt } from "@/ai/flows/generate-robots-txt";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, FileText, Wand2, Copy, PlusCircle, Trash2, Download } from "lucide-react";

type Rule = {
  userAgent: string;
  disallow: string[];
  allow: string[];
};

export default function RobotsTxtGeneratorPage() {
  const [rules, setRules] = useState<Rule[]>([
    { userAgent: "*", disallow: ['/admin', '/private/'], allow: [] },
  ]);
  const [sitemapUrl, setSitemapUrl] = useState("");
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleRuleChange = (index: number, field: keyof Rule, value: string | string[]) => {
    const newRules = [...rules];
    if (field === 'disallow' || field === 'allow') {
        newRules[index][field] = Array.isArray(value) ? value : value.split(',').map(s => s.trim());
    } else {
        newRules[index][field] = value as string;
    }
    setRules(newRules);
  };
  
  const handlePathChange = (ruleIndex: number, type: 'allow' | 'disallow', pathIndex: number, value: string) => {
    const newRules = [...rules];
    newRules[ruleIndex][type][pathIndex] = value;
    setRules(newRules);
  }

  const addPath = (ruleIndex: number, type: 'allow' | 'disallow') => {
    const newRules = [...rules];
    newRules[ruleIndex][type].push('');
    setRules(newRules);
  }

  const removePath = (ruleIndex: number, type: 'allow' | 'disallow', pathIndex: number) => {
    const newRules = [...rules];
    newRules[ruleIndex][type].splice(pathIndex, 1);
    setRules(newRules);
  }

  const addRule = () => {
    setRules([...rules, { userAgent: "", disallow: [], allow: [] }]);
  };

  const removeRule = (index: number) => {
    const newRules = rules.filter((_, i) => i !== index);
    setRules(newRules);
  };

  const handleGenerate = () => {
    startGenerating(async () => {
      setGeneratedContent(null);
      try {
        const result = await generateRobotsTxt({ rules, sitemapUrl });
        setGeneratedContent(result.robotsTxtContent);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error generating content",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `robots.txt content has been copied.`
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
    const blob = new Blob([generatedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'robots.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>Robots.txt Generator</CardTitle>
            <CardDescription>
              Configure the rules for search engine crawlers on your site.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rules.map((rule, index) => (
              <Card key={index} className="p-4 space-y-3 relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => removeRule(index)}>
                    <Trash2 className="h-4 w-4 text-destructive"/>
                </Button>
                <div className="space-y-2">
                    <Label htmlFor={`user-agent-${index}`}>User-Agent</Label>
                    <Input
                        id={`user-agent-${index}`}
                        placeholder="e.g., * or Googlebot"
                        value={rule.userAgent}
                        onChange={(e) => handleRuleChange(index, 'userAgent', e.target.value)}
                        disabled={isGenerating}
                    />
                </div>
                 <div className="space-y-2">
                    <Label>Disallowed Paths</Label>
                    {rule.disallow.map((path, pathIndex) => (
                        <div key={pathIndex} className="flex items-center gap-2">
                             <Input
                                placeholder="/admin/"
                                value={path}
                                onChange={(e) => handlePathChange(index, 'disallow', pathIndex, e.target.value)}
                                disabled={isGenerating}
                            />
                            <Button variant="ghost" size="icon" onClick={() => removePath(index, 'disallow', pathIndex)} disabled={isGenerating}>
                                <Trash2 className="h-4 w-4"/>
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={() => addPath(index, 'disallow')}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Disallow
                    </Button>
                </div>
                 <div className="space-y-2">
                    <Label>Allowed Paths</Label>
                    {rule.allow.map((path, pathIndex) => (
                         <div key={pathIndex} className="flex items-center gap-2">
                            <Input
                                placeholder="/allowed-path/"
                                value={path}
                                onChange={(e) => handlePathChange(index, 'allow', pathIndex, e.target.value)}
                                disabled={isGenerating}
                            />
                            <Button variant="ghost" size="icon" onClick={() => removePath(index, 'allow', pathIndex)} disabled={isGenerating}>
                                <Trash2 className="h-4 w-4"/>
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={() => addPath(index, 'allow')}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Allow
                    </Button>
                </div>
              </Card>
            ))}
             <Button onClick={addRule} variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Rule
            </Button>
             <div className="space-y-2">
                <Label htmlFor="sitemap-url">Sitemap URL (Optional)</Label>
                <Input
                    id="sitemap-url"
                    placeholder="https://example.com/sitemap.xml"
                    value={sitemapUrl}
                    onChange={(e) => setSitemapUrl(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate robots.txt
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating your robots.txt...</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedContent && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your robots.txt content will appear here</h3>
                        <p className="text-muted-foreground">Configure your rules on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedContent && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Generated robots.txt</CardTitle>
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
                            <Textarea readOnly value={generatedContent} className="h-96 font-mono text-xs" />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
