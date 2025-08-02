
"use client";

import React, { useState, useTransition } from "react";
import { generateCodeSnippet } from "@/ai/flows/generate-code-snippet";
import type { GenerateCodeSnippetOutput } from "@/ai/flows/generate-code-snippet";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Code2, Clipboard } from "lucide-react";

export default function CodeSnippetGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [generatedCode, setGeneratedCode] = useState<GenerateCodeSnippetOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt) {
      toast({
        variant: "destructive",
        title: "Missing Prompt",
        description: "Please describe the code you want to generate.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedCode(null);
      try {
        const result = await generateCodeSnippet({ prompt });
        setGeneratedCode(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Code",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: "The code snippet has been copied."
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy the code."
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI Code Snippet Generator</CardTitle>
            <CardDescription>
              Describe a component in plain English, and let AI build it for you using React, Tailwind CSS, and shadcn/ui.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="prompt-input">Component Description</Label>
                <Textarea
                    id="prompt-input"
                    placeholder="e.g., 'A login form with email and password fields, a submit button, and a link to reset password.'"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={isGenerating}
                    rows={8}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Code
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Writing code...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is architecting your component. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedCode && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Code2 className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your code snippet will appear here</h3>
                        <p className="text-muted-foreground">Describe the component you want on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedCode && (
                <div className="animate-in fade-in-50">
                    <Card className="relative group">
                      <CardHeader>
                        <CardTitle>Generated Code</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <Button variant="ghost" size="icon" className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopy(generatedCode.code)}>
                              <Clipboard />
                          </Button>
                          <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto text-xs max-h-[70vh]">
                              <code>
                                  {generatedCode.code}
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
