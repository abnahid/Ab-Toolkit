"use client";

import React, { useState, useTransition } from "react";
import { generateBlogTopics } from "@/ai/flows/generate-blog-topics";
import type { GenerateBlogTopicsOutput } from "@/ai/flows/generate-blog-topics";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Lightbulb } from "lucide-react";

export default function BlogTopicGeneratorPage() {
  const [keyword, setKeyword] = useState("");
  const [generatedTopics, setGeneratedTopics] = useState<GenerateBlogTopicsOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!keyword) {
      toast({
        variant: "destructive",
        title: "Missing Keyword",
        description: "Please enter a keyword to generate ideas for.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedTopics(null);
      try {
        const result = await generateBlogTopics({ keyword });
        setGeneratedTopics(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Ideas",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `Topic has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy topic.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI Blog Topic Generator</CardTitle>
            <CardDescription>
              Never run out of content ideas again. Enter a keyword to generate a list of engaging blog topics.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="keyword-input">Your Keyword</Label>
                 <div className="flex items-center gap-2">
                    <Input
                        id="keyword-input"
                        placeholder="e.g., 'sustainable fashion'"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        disabled={isGenerating}
                         onKeyDown={(e) => {
                          if (e.key === 'Enter') handleGenerate();
                        }}
                    />
                    <Button onClick={handleGenerate} disabled={isGenerating}>
                        {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                        Generate Ideas
                    </Button>
                </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8">
            {isGenerating && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Brainstorming ideas...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is getting creative. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedTopics && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Lightbulb className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your blog topic ideas will appear here</h3>
                        <p className="text-muted-foreground">Enter a keyword above and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedTopics && (
                <div className="animate-in fade-in-50 space-y-4">
                    {generatedTopics.topics.map((topic, index) => (
                       <Card key={index} className="group">
                         <CardContent className="p-4 flex items-center justify-between">
                           <p className="font-medium">{topic}</p>
                           <Button
                                variant="ghost"
                                size="icon"
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => handleCopy(topic)}
                            >
                                <Copy />
                           </Button>
                         </CardContent>
                       </Card>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
