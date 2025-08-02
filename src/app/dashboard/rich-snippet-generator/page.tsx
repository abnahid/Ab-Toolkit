
"use client";

import React, { useState, useTransition } from "react";
import { generateRichSnippet } from "@/ai/flows/generate-rich-snippet";
import type { GenerateRichSnippetInput, GenerateRichSnippetOutput } from "@/ai/schemas/generate-rich-snippet-schemas";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Code, PlusCircle, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type FaqItem = {
    question: string;
    answer: string;
};

export default function RichSnippetGeneratorPage() {
    const [activeTab, setActiveTab] = useState<'Article' | 'FAQ'>('Article');
    const [generatedResult, setGeneratedResult] = useState<GenerateRichSnippetOutput | null>(null);

    // Article State
    const [headline, setHeadline] = useState('');
    const [author, setAuthor] = useState('');
    const [publishDate, setPublishDate] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    // FAQ State
    const [faqs, setFaqs] = useState<FaqItem[]>([{ question: '', answer: '' }]);
    
    const [isGenerating, startGenerating] = useTransition();
    const { toast } = useToast();

    const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
        const newFaqs = [...faqs];
        newFaqs[index][field] = value;
        setFaqs(newFaqs);
    };

    const addFaq = () => {
        setFaqs([...faqs, { question: '', answer: '' }]);
    };

    const removeFaq = (index: number) => {
        const newFaqs = faqs.filter((_, i) => i !== index);
        setFaqs(newFaqs);
    };

    const handleGenerate = () => {
        let input: GenerateRichSnippetInput;

        if (activeTab === 'Article') {
            if (!headline || !author || !publishDate) {
                toast({ variant: "destructive", title: "Missing Fields", description: "Headline, Author, and Publish Date are required for an Article schema." });
                return;
            }
            input = {
                type: 'Article',
                data: { headline, authorName: author, datePublished: publishDate, imageUrl }
            };
        } else { // FAQ
            const validFaqs = faqs.filter(faq => faq.question.trim() && faq.answer.trim());
            if (validFaqs.length === 0) {
                toast({ variant: "destructive", title: "Missing FAQs", description: "Please provide at least one complete question and answer pair." });
                return;
            }
            input = {
                type: 'FAQ',
                data: {
                    faqs: validFaqs.map(faq => ({ questionName: faq.question, answerText: faq.answer }))
                }
            };
        }

        startGenerating(async () => {
            setGeneratedResult(null);
            try {
                const result = await generateRichSnippet(input);
                setGeneratedResult(result);
            } catch (error) {
                console.error(error);
                toast({ variant: "destructive", title: "Error Generating Schema", description: "Something went wrong. Please try again." });
            }
        });
    };

    const handleCopy = (textToCopy: string) => {
        navigator.clipboard.writeText(textToCopy).then(() => {
            toast({ title: "Copied to Clipboard", description: "The schema script has been copied." });
        }).catch(err => {
            toast({ variant: "destructive", title: "Copy Failed", description: "Could not copy the script." });
        });
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Google Rich Snippet Generator</CardTitle>
                        <CardDescription>
                            Create structured data in JSON-LD format to help Google understand your content and display rich snippets in search results.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="Article">Article</TabsTrigger>
                                <TabsTrigger value="FAQ">FAQ Page</TabsTrigger>
                            </TabsList>
                            <TabsContent value="Article" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="headline">Headline</Label>
                                    <Input id="headline" placeholder="Your Article Title" value={headline} onChange={(e) => setHeadline(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="author">Author Name</Label>
                                    <Input id="author" placeholder="John Doe" value={author} onChange={(e) => setAuthor(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="publishDate">Publish Date</Label>
                                    <Input id="publishDate" type="date" value={publishDate} onChange={(e) => setPublishDate(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="imageUrl">Image URL (Optional)</Label>
                                    <Input id="imageUrl" placeholder="https://example.com/image.jpg" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                                </div>
                            </TabsContent>
                            <TabsContent value="FAQ" className="space-y-4 pt-4">
                                {faqs.map((faq, index) => (
                                    <Card key={index} className="p-4 relative space-y-3">
                                        <Label>Question {index + 1}</Label>
                                         <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => removeFaq(index)}>
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                        </Button>
                                        <Input placeholder="Enter your question" value={faq.question} onChange={(e) => handleFaqChange(index, 'question', e.target.value)} />
                                        <Textarea placeholder="Enter your answer" value={faq.answer} onChange={(e) => handleFaqChange(index, 'answer', e.target.value)} rows={3}/>
                                    </Card>
                                ))}
                                <Button variant="outline" onClick={addFaq} className="w-full">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Question
                                </Button>
                            </TabsContent>
                        </Tabs>
                        <Button onClick={handleGenerate} disabled={isGenerating} className="w-full mt-6">
                            {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                            Generate Schema
                        </Button>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                     {isGenerating && (
                         <Card className="shadow-lg h-full">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Generating schema...</p>
                            </CardContent>
                         </Card>
                    )}

                    {!isGenerating && !generatedResult && (
                         <Card className="shadow-lg min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                                <Code className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Your JSON-LD script will appear here</h3>
                                <p className="text-muted-foreground">Fill out the form and click "Generate" to start.</p>
                            </CardContent>
                         </Card>
                    )}
                    
                    {generatedResult && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>Generated JSON-LD Schema</CardTitle>
                                <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.jsonLdScript)}>
                                    <Copy/>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto text-xs">
                                    <code>
                                        {generatedResult.jsonLdScript}
                                    </code>
                                </pre>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
