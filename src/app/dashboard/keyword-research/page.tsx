"use client";

import React, { useState, useTransition } from "react";
import { generateKeywordResearch } from "@/ai/flows/generate-keyword-research";
import type { GenerateKeywordResearchOutput } from "@/ai/flows/generate-keyword-research";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Search, Wand2, Info, Target, HelpCircle, KeyRound, ExternalLink, MessageSquareQuote } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function KeywordResearchPage() {
  const [keyword, setKeyword] = useState("");
  const [generatedResult, setGeneratedResult] = useState<GenerateKeywordResearchOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!keyword) {
      toast({
        variant: "destructive",
        title: "Missing Keyword",
        description: "Please enter a keyword to research.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateKeywordResearch({ keyword });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Research",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };
  
  const getDifficultyColor = (score: number) => {
    if (score <= 33) return 'bg-green-500';
    if (score <= 66) return 'bg-yellow-500';
    return 'bg-red-500';
  }
  
  const renderKeywordList = (keywords: string[]) => (
    <div className="flex flex-wrap gap-2">
        {keywords.map((kw, index) => (
            <div key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                {kw}
            </div>
        ))}
    </div>
  )

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI Keyword Research</CardTitle>
            <CardDescription>
              Enter a keyword for an in-depth AI-powered analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="keyword-input">Keyword</Label>
                <Input
                    id="keyword-input"
                    placeholder="e.g., 'sustainable energy'"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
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
              Analyze Keyword
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Analyzing keyword landscape...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is gathering intel. This may take a moment.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Search className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your keyword analysis will appear here</h3>
                        <p className="text-muted-foreground">Enter a keyword on the left and click "Analyze" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader>
                            <CardTitle>Analysis for: <span className="text-primary">{keyword}</span></CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                            <Card className="p-4">
                                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Target className="w-5 h-5 text-primary"/> Estimated Difficulty</h3>
                                <div className="text-4xl font-bold">{generatedResult.estimatedDifficulty.score} <span className="text-lg font-normal text-muted-foreground">/ 100</span></div>
                                <Progress value={generatedResult.estimatedDifficulty.score} className="h-2 mt-2" indicatorClassName={getDifficultyColor(generatedResult.estimatedDifficulty.score)} />
                                <p className="text-sm text-muted-foreground mt-4">{generatedResult.estimatedDifficulty.explanation}</p>
                            </Card>
                             <Card className="p-4">
                                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Info className="w-5 h-5 text-primary"/> Search Intent</h3>
                                <div className="font-bold text-xl">{generatedResult.searchIntent.intent}</div>
                                <p className="text-sm text-muted-foreground mt-2">{generatedResult.searchIntent.explanation}</p>
                            </Card>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><HelpCircle className="w-6 h-6 text-primary"/> Keyword Suggestions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><KeyRound className="w-5 h-5"/> Related Keywords</h4>
                                {renderKeywordList(generatedResult.suggestions.relatedKeywords)}
                           </div>
                           <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><ExternalLink className="w-5 h-5"/> Long-Tail Keywords</h4>
                                {renderKeywordList(generatedResult.suggestions.longTailKeywords)}
                           </div>
                           <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><MessageSquareQuote className="w-5 h-5"/> Question Keywords</h4>
                                {renderKeywordList(generatedResult.suggestions.questionKeywords)}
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

declare module 'react' {
  interface ComponentProps<T> {
    indicatorClassName?: string;
  }
}
