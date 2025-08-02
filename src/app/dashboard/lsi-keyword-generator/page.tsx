"use client";

import React, { useState, useTransition } from "react";
import { generateLsiKeywords } from "@/ai/flows/generate-lsi-keywords";
import type { GenerateLsiKeywordsOutput } from "@/ai/flows/generate-lsi-keywords";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Puzzle, Lightbulb } from "lucide-react";

export default function LsiKeywordGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [generatedKeywords, setGeneratedKeywords] = useState<GenerateLsiKeywordsOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Missing Topic",
        description: "Please enter a topic to generate LSI keywords for.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedKeywords(null);
      try {
        const result = await generateLsiKeywords({ topic });
        setGeneratedKeywords(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Keywords",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `LSI Keywords have been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy keywords.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>LSI Keyword Generator</CardTitle>
            <CardDescription>
              LSI (Latent Semantic Indexing) keywords are terms semantically related to your main topic. Using them helps search engines better understand your content's context, leading to improved rankings. Enter a topic to get started.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="topic-input">Topic or Main Keyword</Label>
                <Input
                    id="topic-input"
                    placeholder="e.g., 'digital marketing'"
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
              Generate LSI Keywords
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Finding contextual keywords...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is analyzing relationships. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedKeywords && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Puzzle className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your LSI keywords will appear here</h3>
                        <p className="text-muted-foreground">Enter a topic on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedKeywords && (
                <div className="space-y-6 animate-in fade-in-50">
                   <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="w-6 h-6 text-primary" />
                            <CardTitle className="text-xl">Generated LSI Keywords for "{topic}"</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedKeywords.lsiKeywords.join(', '))}>
                            <Copy />
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {generatedKeywords.lsiKeywords.map((kw, index) => (
                                <div key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                                    {kw}
                                </div>
                            ))}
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
