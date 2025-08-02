
"use client";

import React, { useState, useTransition } from "react";
import { generateFaq } from "@/ai/flows/generate-faq";
import type { GenerateFaqOutput } from "@/ai/flows/generate-faq";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, HelpCircle, BookUser } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FaqGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [generatedFaqs, setGeneratedFaqs] = useState<GenerateFaqOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Missing Topic",
        description: "Please enter a topic to generate FAQs for.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedFaqs(null);
      try {
        const result = await generateFaq({ topic });
        setGeneratedFaqs(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating FAQs",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `The answer has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy the answer.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI FAQ Generator</CardTitle>
            <CardDescription>
              Enter a product, service, or topic to generate a list of relevant FAQs and answers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="topic-input">Your Topic</Label>
                 <div className="flex items-center gap-2">
                    <Input
                        id="topic-input"
                        placeholder="e.g., 'Our new mobile app'"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        disabled={isGenerating}
                         onKeyDown={(e) => {
                          if (e.key === 'Enter') handleGenerate();
                        }}
                    />
                    <Button onClick={handleGenerate} disabled={isGenerating}>
                        {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                        Generate FAQs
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
                        <p className="text-lg text-muted-foreground font-medium">Generating questions and answers...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is thinking. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedFaqs && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <BookUser className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your FAQs will appear here</h3>
                        <p className="text-muted-foreground">Enter a topic above and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedFaqs && (
                <Accordion type="single" collapsible className="w-full space-y-4 animate-in fade-in-50">
                    {generatedFaqs.faqs.map((faq, index) => (
                       <Card key={index} className="overflow-hidden">
                           <AccordionItem value={`item-${index}`} className="border-b-0">
                                <AccordionTrigger className="p-4 hover:no-underline font-semibold text-left">
                                    <div className="flex items-start gap-4">
                                        <HelpCircle className="h-5 w-5 mt-1 text-primary"/>
                                        <span>{faq.question}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="p-4 pt-0">
                                   <div className="pl-9 relative">
                                        <p className="text-muted-foreground">{faq.answer}</p>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="absolute top-0 -right-2 h-7 w-7"
                                            onClick={() => handleCopy(faq.answer)}
                                        >
                                            <Copy className="h-4 w-4"/>
                                        </Button>
                                   </div>
                                </AccordionContent>
                           </AccordionItem>
                       </Card>
                    ))}
                </Accordion>
            )}
        </div>
      </div>
    </div>
  );
}
