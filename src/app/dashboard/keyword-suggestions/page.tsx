"use client";

import React, { useState, useTransition } from "react";
import { generateKeywordSuggestions } from "@/ai/flows/generate-keyword-suggestions";
import type { GenerateKeywordSuggestionsOutput } from "@/ai/flows/generate-keyword-suggestions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Lightbulb, Wand2, Copy, MessageSquareQuote, ShoppingCart, KeyRound, ExternalLink } from "lucide-react";

export default function KeywordSuggestionsPage() {
  const [topic, setTopic] = useState("");
  const [generatedKeywords, setGeneratedKeywords] = useState<GenerateKeywordSuggestionsOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Missing Topic",
        description: "Please enter a topic to generate keywords for.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedKeywords(null);
      try {
        const result = await generateKeywordSuggestions({ topic });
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

  const handleCopy = (textToCopy: string, fieldName: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `${fieldName} have been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy ${fieldName}.`
      })
    })
  }
  
  const renderKeywordList = (title: string, keywords: string[], icon: React.ReactNode, categoryName: string) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            {icon}
            <CardTitle className="text-xl">{title}</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => handleCopy(keywords.join('\n'), categoryName)}>
            <Copy />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
            {keywords.map((kw, index) => (
                <div key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                    {kw}
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )


  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>Keyword Suggestion Tool</CardTitle>
            <CardDescription>
              Enter a topic to discover related, long-tail, and commercial keywords.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="topic-input">Topic or Seed Keyword</Label>
                <Input
                    id="topic-input"
                    placeholder="e.g., 'content marketing'"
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
              Generate Keywords
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Discovering keyword opportunities...</p>
                        <p className="text-sm text-center text-muted-foreground">This can take a moment. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedKeywords && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Lightbulb className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your keyword ideas will appear here</h3>
                        <p className="text-muted-foreground">Enter a topic on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedKeywords && (
                <div className="space-y-6 animate-in fade-in-50">
                    {renderKeywordList("Long-Tail Keywords", generatedKeywords.longTailKeywords, <ExternalLink className="w-6 h-6 text-primary" />, "Long-Tail Keywords")}
                    {renderKeywordList("Question Keywords", generatedKeywords.questionKeywords, <MessageSquareQuote className="w-6 h-6 text-primary" />, "Question Keywords")}
                    {renderKeywordList("Related Keywords", generatedKeywords.relatedKeywords, <KeyRound className="w-6 h-6 text-primary" />, "Related Keywords")}
                    {renderKeywordList("Commercial Keywords", generatedKeywords.commercialKeywords, <ShoppingCart className="w-6 h-6 text-primary" />, "Commercial Keywords")}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
