"use client";

import React, { useState, useTransition } from "react";
import { generateSeoBlog } from "@/ai/flows/generate-seo-blog";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, FileText, Wand2, Copy, Download } from "lucide-react";
import type { GenerateSeoBlogOutput } from "@/ai/flows/generate-seo-blog";


export default function BlogGeneratorPage() {
  const [title, setTitle] = useState("");
  const [keywords, setKeywords] = useState("");
  const [description, setDescription] = useState("");
  const [tone, setTone] = useState("natural");
  const [generatedContent, setGeneratedContent] = useState<GenerateSeoBlogOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerateBlog = () => {
    if (!title || !keywords || !description) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please provide a title, keywords, and a short description.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedContent(null);
      try {
        const result = await generateSeoBlog({ title, keywords, description, tone });
        setGeneratedContent(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error generating blog",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string, fieldName: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `${fieldName} has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy ${fieldName}.`
      })
    })
  }

  const handleDownload = () => {
    if (!generatedContent) return;
    const blob = new Blob([generatedContent.blogContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/ /g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>Blog Post Generator</CardTitle>
            <CardDescription>
              Fill in the details below to generate a powerful, SEO-optimized blog post.
              <p className="text-xs text-accent mt-2">✨ Highlighted as the most interesting tool! ✨</p>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="blog-title">Blog Title</Label>
                <Input
                    id="blog-title"
                    placeholder="e.g., '10 Tips for Better SEO'"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="blog-keywords">Keywords</Label>
                <Input
                    id="blog-keywords"
                    placeholder="e.g., 'seo, marketing, ranking'"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
             <div className="space-y-2">
                <Label htmlFor="blog-description">Short Description</Label>
                <Textarea
                    id="blog-description"
                    placeholder="Briefly describe what the blog post will be about."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="blog-tone">Tone/Style</Label>
                 <Select value={tone} onValueChange={setTone} disabled={isGenerating}>
                    <SelectTrigger id="blog-tone">
                        <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="natural">Natural</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="humorous">Humorous</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateBlog} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Blog Post
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating your SEO masterpiece...</p>
                        <p className="text-sm text-center text-muted-foreground">This can take up to a minute. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedContent && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your content will appear here</h3>
                        <p className="text-muted-foreground">Fill out the form on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedContent && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>SEO Meta Information</CardTitle>
                             <Button variant="ghost" size="icon" onClick={handleDownload}>
                                <Download />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label>Generated SEO Title</Label>
                                <div className="flex items-center gap-2">
                                    <Input readOnly value={generatedContent.seoTitle} className="flex-1"/>
                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedContent.seoTitle, 'Title')}>
                                        <Copy/>
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Generated Meta Description</Label>
                                 <div className="flex items-center gap-2">
                                    <Textarea readOnly value={generatedContent.seoMetaDescription} className="flex-1" rows={3}/>
                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedContent.seoMetaDescription, 'Meta Description')}>
                                        <Copy/>
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Generated Blog Content</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="prose dark:prose-invert max-w-none h-[60vh] overflow-y-auto p-4 border rounded-md relative group">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopy(generatedContent.blogContent, 'Blog Content')}>
                                    <Copy/>
                                </Button>
                                <div dangerouslySetInnerHTML={{ __html: generatedContent.blogContent.replace(/\n/g, '<br />') }} />
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>Keyword Analysis</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2">Suggested High-Quality SEO Keywords:</h4>
                                <p className="text-sm text-muted-foreground">{generatedContent.suggestedKeywords.join(', ')}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-2">Keywords Used in Blog Content:</h4>
                                <p className="text-sm text-muted-foreground">{generatedContent.usedKeywords.join(', ')}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
