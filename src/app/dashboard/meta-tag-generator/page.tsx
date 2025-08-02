"use client";

import React, { useState, useTransition } from "react";
import { generateMetaTags } from "@/ai/flows/generate-meta-tags";
import type { GenerateMetaTagsOutput } from "@/ai/flows/generate-meta-tags";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Code } from "lucide-react";

export default function MetaTagGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [generatedResult, setGeneratedResult] = useState<GenerateMetaTagsOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Missing Topic",
        description: "Please enter a topic or URL.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateMetaTags({ topic });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Tags",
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

  const generatedHtml = generatedResult ? 
`<title>${generatedResult.title}</title>
<meta name="description" content="${generatedResult.metaDescription}">
<meta name="keywords" content="${generatedResult.metaKeywords.join(', ')}">`
: "";


  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>Meta Tag Generator</CardTitle>
            <CardDescription>
              Enter a topic or URL to generate SEO-friendly meta tags.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="topic-input">Topic / URL</Label>
                <Input
                    id="topic-input"
                    placeholder="e.g., 'Gourmet Coffee Beans'"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    disabled={isGenerating}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleGenerate();
                    }}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Meta Tags
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating meta tags...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is working its magic. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Code className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your meta tags will appear here</h3>
                        <p className="text-muted-foreground">Enter a topic on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                         <CardHeader>
                            <CardTitle>Generated Tags for: <span className="text-primary">{topic}</span></CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label>Title Tag</Label>
                                <div className="flex items-center gap-2">
                                    <Input readOnly value={generatedResult.title} className="flex-1"/>
                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.title, 'Title')}>
                                        <Copy/>
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">{generatedResult.title.length} / 60 characters</p>
                            </div>
                            <div className="space-y-2">
                                <Label>Meta Description</Label>
                                 <div className="flex items-center gap-2">
                                    <Textarea readOnly value={generatedResult.metaDescription} className="flex-1" rows={3}/>
                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.metaDescription, 'Meta Description')}>
                                        <Copy/>
                                    </Button>
                                </div>
                                 <p className="text-xs text-muted-foreground">{generatedResult.metaDescription.length} / 160 characters</p>
                            </div>
                             <div className="space-y-2">
                                <Label>Meta Keywords</Label>
                                 <div className="flex items-center gap-2">
                                    <Textarea readOnly value={generatedResult.metaKeywords.join(', ')} className="flex-1" rows={2}/>
                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.metaKeywords.join(', '), 'Meta Keywords')}>
                                        <Copy/>
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>HTML Code</CardTitle>
                             <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedHtml, "HTML Code")}>
                                <Copy />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto">
                                <code>
                                    {generatedHtml}
                                </code>
                            </pre>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
