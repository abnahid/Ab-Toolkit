
"use client";

import React, { useState, useTransition } from "react";
import { paraphraseContent } from "@/ai/flows/paraphrase-content";
import type { ParaphraseContentOutput } from "@/ai/schemas/paraphrase-content-schemas";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoaderCircle, Wand2, Copy, Repeat, ArrowRight } from "lucide-react";

export default function ContentParaphraserPage() {
  const [originalText, setOriginalText] = useState("");
  const [rewrittenText, setRewrittenText] = useState<ParaphraseContentOutput | null>(null);
  const [tone, setTone] = useState("SEO-friendly and natural");

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!originalText.trim()) {
      toast({
        variant: "destructive",
        title: "No Text Provided",
        description: "Please enter some text to paraphrase.",
      });
      return;
    }

    startGenerating(async () => {
      setRewrittenText(null);
      try {
        const result = await paraphraseContent({ text: originalText, tone });
        setRewrittenText(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Paraphrasing",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: "The rewritten text has been copied."
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy the text."
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI Content Paraphraser & Rewriter</CardTitle>
            <CardDescription>
              Rewrite your content to be more engaging, clear, or professional. Choose a tone and let the AI do the rest.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-2">
            <div className="grid gap-2">
                <Label htmlFor="original-text" className="text-lg font-semibold">Original Text</Label>
                <Textarea
                    id="original-text"
                    placeholder="Paste the content you want to rewrite here..."
                    value={originalText}
                    onChange={(e) => setOriginalText(e.target.value)}
                    disabled={isGenerating}
                    rows={15}
                />
            </div>
            <div className="grid gap-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor="rewritten-text" className="text-lg font-semibold">Rewritten Text</Label>
                    <Button variant="ghost" size="icon" onClick={() => handleCopy(rewrittenText?.rewrittenText || '')} disabled={!rewrittenText?.rewrittenText}>
                        <Copy />
                    </Button>
                </div>
                 <Textarea
                    id="rewritten-text"
                    readOnly
                    placeholder="Your rewritten content will appear here..."
                    value={rewrittenText?.rewrittenText || ''}
                    disabled={isGenerating}
                    rows={15}
                    className="bg-secondary/50"
                />
            </div>
          </CardContent>
          <CardFooter className="flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full sm:w-auto">
                <Label htmlFor="tone-select" className="sr-only">Tone</Label>
                 <Select value={tone} onValueChange={setTone} disabled={isGenerating}>
                    <SelectTrigger id="tone-select">
                        <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="SEO-friendly and natural">SEO-friendly & Natural</SelectItem>
                        <SelectItem value="more professional">More Professional</SelectItem>
                        <SelectItem value="more casual">More Casual</SelectItem>
                        <SelectItem value="simpler and easier to read">Simpler</SelectItem>
                        <SelectItem value="more persuasive">More Persuasive</SelectItem>
                        <SelectItem value="more formal">More Formal</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full sm:w-auto">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Paraphrase
            </Button>
          </CardFooter>
        </Card>

        {isGenerating && (
            <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50">
                <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-lg shadow-2xl">
                    <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-lg text-muted-foreground font-medium">Rewriting your content...</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
