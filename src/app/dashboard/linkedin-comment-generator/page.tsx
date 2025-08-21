
"use client";

import React, { useState, useTransition } from "react";
import { generateLinkedInComment } from "@/ai/flows/generate-linkedin-comment";
import type { GenerateLinkedInCommentOutput } from "@/ai/schemas/generate-linkedin-comment-schemas";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, MessageSquare, Linkedin } from "lucide-react";

export default function LinkedInCommentGeneratorPage() {
  const [postText, setPostText] = useState("");
  const [generatedResult, setGeneratedResult] = useState<GenerateLinkedInCommentOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!postText.trim()) {
      toast({
        variant: "destructive",
        title: "No Post Provided",
        description: "Please paste the LinkedIn post content to generate comments.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateLinkedInComment({ postText });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Comments",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string, commentNumber: number) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `Comment #${commentNumber} has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy the comment.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI LinkedIn Comment Generator</CardTitle>
            <CardDescription>
              Paste a LinkedIn post below to generate two engaging, friendly, and insightful comment options.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="post-input">LinkedIn Post Content</Label>
                <Textarea
                    id="post-input"
                    placeholder="Paste the content of the LinkedIn post here..."
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    disabled={isGenerating}
                    rows={15}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Comments
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating insightful comments...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is crafting the perfect response. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Linkedin className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your LinkedIn comments will appear here</h3>
                        <p className="text-muted-foreground">Paste a post on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="space-y-6 animate-in fade-in-50">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Comment Option 1</CardTitle>
                            <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.comment1, 1)}>
                                <Copy />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground p-4 bg-secondary/50 rounded-md">{generatedResult.comment1}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Comment Option 2</CardTitle>
                             <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.comment2, 2)}>
                                <Copy />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground p-4 bg-secondary/50 rounded-md">{generatedResult.comment2}</p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
