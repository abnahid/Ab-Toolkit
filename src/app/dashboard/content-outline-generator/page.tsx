
"use client";

import React, { useState, useTransition } from "react";
import { generateContentOutline } from "@/ai/flows/generate-content-outline";
import type { GenerateContentOutlineOutput } from "@/ai/schemas/generate-content-outline-schemas";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, ListTree, Edit, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ContentOutlineGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [generatedResult, setGeneratedResult] = useState<GenerateContentOutlineOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Missing Topic",
        description: "Please enter a topic to generate an outline for.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateContentOutline({ topic });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Outline",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const fullOutlineText = generatedResult?.outline.map(section => {
    return `${section.title}\n${section.subheadings.map(sub => `  - ${sub}`).join('\n')}`;
  }).join('\n\n');

  const handleCopy = () => {
    if (!fullOutlineText) return;
    navigator.clipboard.writeText(fullOutlineText).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `The full outline has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy the outline.`
      })
    })
  }

  const handleDownload = () => {
    if (!fullOutlineText) return;
    const blob = new Blob([fullOutlineText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${topic.replace(/ /g, "_")}_outline.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }


  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI Content Outline Generator</CardTitle>
            <CardDescription>
              Enter a topic or title to generate a structured outline for your article or blog post.
              <p className="text-xs text-accent mt-2">✨ Highlighted as the most interesting tool! ✨</p>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="topic-input">Your Topic</Label>
                 <div className="flex items-center gap-2">
                    <Input
                        id="topic-input"
                        placeholder="e.g., 'The Future of Renewable Energy'"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        disabled={isGenerating}
                         onKeyDown={(e) => {
                          if (e.key === 'Enter') handleGenerate();
                        }}
                    />
                    <Button onClick={handleGenerate} disabled={isGenerating}>
                        {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                        Generate Outline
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
                        <p className="text-lg text-muted-foreground font-medium">Building your content structure...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is architecting the flow. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Edit className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your content outline will appear here</h3>
                        <p className="text-muted-foreground">Enter a topic above and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="animate-in fade-in-50 space-y-4">
                    <div className="flex justify-end gap-2">
                         <Button variant="outline" onClick={handleCopy} disabled={!fullOutlineText}>
                            <Copy className="mr-2"/> Copy Full Outline
                        </Button>
                         <Button variant="outline" onClick={handleDownload} disabled={!fullOutlineText}>
                            <Download className="mr-2"/> Download Outline
                        </Button>
                    </div>
                    <Accordion type="multiple" defaultValue={generatedResult.outline.map((_, i) => `item-${i}`)} className="w-full space-y-2">
                        {generatedResult.outline.map((section, index) => (
                        <Card key={index} className="overflow-hidden">
                            <AccordionItem value={`item-${index}`} className="border-b-0">
                                    <AccordionTrigger className="p-4 hover:no-underline font-semibold text-left bg-secondary/50">
                                        <div className="flex items-start gap-4">
                                            <ListTree className="h-5 w-5 mt-1 text-primary"/>
                                            <span>{section.title}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-4 pt-2">
                                    <ul className="pl-9 space-y-2 list-disc list-inside text-muted-foreground">
                                        {section.subheadings.map((sub, subIndex) => (
                                            <li key={subIndex}>{sub}</li>
                                        ))}
                                    </ul>
                                    </AccordionContent>
                            </AccordionItem>
                        </Card>
                        ))}
                    </Accordion>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
