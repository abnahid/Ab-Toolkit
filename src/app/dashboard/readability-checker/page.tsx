
"use client";

import React, { useState, useTransition } from "react";
import { calculateReadabilityScore } from "@/ai/flows/calculate-readability-score";
import type { CalculateReadabilityScoreOutput } from "@/ai/schemas/calculate-readability-score-schemas";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, BookOpen, Scaling, GraduationCap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function ReadabilityCheckerPage() {
  const [text, setText] = useState("");
  const [generatedResult, setGeneratedResult] = useState<CalculateReadabilityScoreOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!text.trim()) {
      toast({
        variant: "destructive",
        title: "No Text Provided",
        description: "Please paste some content to analyze.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await calculateReadabilityScore({ text });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Analyzing Text",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };
  
  const getScoreColor = (score: number) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI Readability Score Checker</CardTitle>
            <CardDescription>
              Paste your content below to calculate the Flesch-Kincaid reading ease and grade level scores.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="text-input">Your Content</Label>
                <Textarea
                    id="text-input"
                    placeholder="Paste your blog post, article, or any text here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={isGenerating}
                    rows={15}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Calculate Score
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Analyzing readability...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is reading your content. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <BookOpen className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your readability report will appear here</h3>
                        <p className="text-muted-foreground">Paste your content on the left and click "Calculate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="space-y-6 animate-in fade-in-50">
                   <Card>
                        <CardHeader>
                            <CardTitle>Readability Analysis</CardTitle>
                            <CardDescription>{generatedResult.interpretation}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="space-y-2">
                                <h3 className="font-semibold text-lg flex items-center gap-2"><Scaling className="w-5 h-5 text-primary"/> Flesch Reading Ease</h3>
                                <div className="text-5xl font-bold">{generatedResult.fleschReadingEase.toFixed(1)}</div>
                                <Progress value={generatedResult.fleschReadingEase} className="h-3 mt-2" indicatorClassName={getScoreColor(generatedResult.fleschReadingEase)} />
                                <p className="text-sm text-muted-foreground pt-1">Higher scores mean the content is easier to read. 90-100 is very easy, 0-30 is very difficult.</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold text-lg flex items-center gap-2"><GraduationCap className="w-5 h-5 text-primary"/> Flesch-Kincaid Grade Level</h3>
                                <div className="text-5xl font-bold">{generatedResult.fleschKincaidGradeLevel.toFixed(1)}</div>
                                <p className="text-sm text-muted-foreground pt-1">This score corresponds to a U.S. school grade level. A score of 8.0 means an eighth grader can understand the text.</p>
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
