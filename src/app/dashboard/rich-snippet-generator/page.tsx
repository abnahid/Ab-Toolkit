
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
import { Slider } from "@/components/ui/slider";

type FaqItem = {
    question: string;
    answer: string;
};

type ActiveTab = 'Article' | 'FAQ' | 'Review' | 'Organization' | 'Person';

export default function RichSnippetGeneratorPage() {
    const [activeTab, setActiveTab] = useState<ActiveTab>('Article');
    const [generatedResult, setGeneratedResult] = useState<GenerateRichSnippetOutput | null>(null);

    // Article State
    const [headline, setHeadline] = useState('');
    const [authorName, setAuthorName] = useState('');
    const [publishDate, setPublishDate] = useState('');
    const [articleImageUrl, setArticleImageUrl] = useState('');

    // FAQ State
    const [faqs, setFaqs] = useState<FaqItem[]>([{ question: '', answer: '' }]);
    
    // Review State
    const [itemName, setItemName] = useState('');
    const [reviewAuthor, setReviewAuthor] = useState('');
    const [ratingValue, setRatingValue] = useState(4.5);
    
    // Organization State
    const [orgName, setOrgName] = useState('');
    const [orgUrl, setOrgUrl] = useState('');
    const [orgLogoUrl, setOrgLogoUrl] = useState('');
    const [orgStreet, setOrgStreet] = useState('');
    const [orgCity, setOrgCity] = useState('');
    const [orgState, setOrgState] = useState('');
    const [orgPostalCode, setOrgPostalCode] = useState('');
    const [orgCountry, setOrgCountry] = useState('');

    // Person State
    const [personName, setPersonName] = useState('');
    const [personUrl, setPersonUrl] = useState('');
    const [personJobTitle, setPersonJobTitle] = useState('');
    const [personImageUrl, setPersonImageUrl] = useState('');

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
        let input: GenerateRichSnippetInput | null = null;

        switch (activeTab) {
            case 'Article':
                if (!headline || !authorName || !publishDate) {
                    toast({ variant: "destructive", title: "Missing Fields", description: "Headline, Author, and Publish Date are required for an Article schema." });
                    return;
                }
                input = {
                    type: 'Article',
                    data: { headline, authorName, datePublished: publishDate, imageUrl: articleImageUrl }
                };
                break;
            case 'FAQ':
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
                break;
            case 'Review':
                 if (!itemName || !reviewAuthor) {
                    toast({ variant: "destructive", title: "Missing Fields", description: "Item Name and Author are required for a Review schema." });
                    return;
                }
                input = {
                    type: 'Review',
                    data: { itemName, authorName: reviewAuthor, ratingValue }
                };
                break;
            case 'Organization':
                if (!orgName || !orgUrl) {
                    toast({ variant: "destructive", title: "Missing Fields", description: "Organization Name and URL are required." });
                    return;
                }
                input = {
                    type: 'Organization',
                    data: { name: orgName, url: orgUrl, logoUrl: orgLogoUrl, streetAddress: orgStreet, city: orgCity, state: orgState, postalCode: orgPostalCode, country: orgCountry }
                };
                break;
            case 'Person':
                 if (!personName) {
                    toast({ variant: "destructive", title: "Missing Field", description: "Person Name is required." });
                    return;
                }
                input = {
                    type: 'Person',
                    data: { name: personName, url: personUrl, jobTitle: personJobTitle, imageUrl: personImageUrl }
                };
                break;
        }


        if (input) {
            const finalInput = input;
            startGenerating(async () => {
                setGeneratedResult(null);
                try {
                    const result = await generateRichSnippet(finalInput);
                    setGeneratedResult(result);
                } catch (error) {
                    console.error(error);
                    toast({ variant: "destructive", title: "Error Generating Schema", description: "Something went wrong. Please try again." });
                }
            });
        }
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
                        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ActiveTab)} className="w-full">
                            <TabsList className="grid w-full grid-cols-3 md:grid-cols-5">
                                <TabsTrigger value="Article">Article</TabsTrigger>
                                <TabsTrigger value="FAQ">FAQ</TabsTrigger>
                                <TabsTrigger value="Review">Review</TabsTrigger>
                                <TabsTrigger value="Organization">Organization</TabsTrigger>
                                <TabsTrigger value="Person">Person</TabsTrigger>
                            </TabsList>

                            {/* Article Form */}
                            <TabsContent value="Article" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="headline">Headline</Label>
                                    <Input id="headline" placeholder="Your Article Title" value={headline} onChange={(e) => setHeadline(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="authorName">Author Name</Label>
                                    <Input id="authorName" placeholder="John Doe" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="publishDate">Publish Date</Label>
                                    <Input id="publishDate" type="date" value={publishDate} onChange={(e) => setPublishDate(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="articleImageUrl">Image URL (Optional)</Label>
                                    <Input id="articleImageUrl" placeholder="https://example.com/image.jpg" value={articleImageUrl} onChange={(e) => setArticleImageUrl(e.target.value)} />
                                </div>
                            </TabsContent>

                            {/* FAQ Form */}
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

                             {/* Review Form */}
                            <TabsContent value="Review" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="itemName">Item/Product Name</Label>
                                    <Input id="itemName" placeholder="e.g., AB ToolKit Pro" value={itemName} onChange={(e) => setItemName(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="reviewAuthor">Reviewer's Name</Label>
                                    <Input id="reviewAuthor" placeholder="e.g., Jane Doe" value={reviewAuthor} onChange={(e) => setReviewAuthor(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="ratingValue">Rating ({ratingValue} / 5)</Label>
                                    <Slider id="ratingValue" min={1} max={5} step={0.5} value={[ratingValue]} onValueChange={(v) => setRatingValue(v[0])} />
                                </div>
                            </TabsContent>

                             {/* Organization Form */}
                            <TabsContent value="Organization" className="space-y-4 pt-4 overflow-y-auto max-h-[50vh] pr-2">
                                <div className="space-y-2">
                                    <Label htmlFor="orgName">Organization Name</Label>
                                    <Input id="orgName" placeholder="e.g., AB ToolKit Inc." value={orgName} onChange={(e) => setOrgName(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="orgUrl">Website URL</Label>
                                    <Input id="orgUrl" placeholder="https://abtoolkit.com" value={orgUrl} onChange={(e) => setOrgUrl(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="orgLogoUrl">Logo URL</Label>
                                    <Input id="orgLogoUrl" placeholder="https://abtoolkit.com/logo.png" value={orgLogoUrl} onChange={(e) => setOrgLogoUrl(e.target.value)} />
                                </div>
                                <h4 className="text-sm font-medium pt-2">Address (Optional)</h4>
                                <div className="space-y-2">
                                    <Label htmlFor="orgStreet">Street Address</Label>
                                    <Input id="orgStreet" value={orgStreet} onChange={(e) => setOrgStreet(e.target.value)} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="orgCity">City</Label>
                                        <Input id="orgCity" value={orgCity} onChange={(e) => setOrgCity(e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="orgState">State/Region</Label>
                                        <Input id="orgState" value={orgState} onChange={(e) => setOrgState(e.target.value)} />
                                    </div>
                                </div>
                                 <div className="grid grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="orgPostalCode">Postal Code</Label>
                                        <Input id="orgPostalCode" value={orgPostalCode} onChange={(e) => setOrgPostalCode(e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="orgCountry">Country</Label>
                                        <Input id="orgCountry" value={orgCountry} onChange={(e) => setOrgCountry(e.target.value)} />
                                    </div>
                                </div>
                            </TabsContent>
                            
                             {/* Person Form */}
                            <TabsContent value="Person" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="personName">Person's Name</Label>
                                    <Input id="personName" placeholder="e.g., John Doe" value={personName} onChange={(e) => setPersonName(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="personUrl">Profile URL (Optional)</Label>
                                    <Input id="personUrl" placeholder="https://example.com/about-john" value={personUrl} onChange={(e) => setPersonUrl(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="personJobTitle">Job Title (Optional)</Label>
                                    <Input id="personJobTitle" placeholder="e.g., CEO" value={personJobTitle} onChange={(e) => setPersonJobTitle(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="personImageUrl">Image URL (Optional)</Label>
                                    <Input id="personImageUrl" placeholder="https://example.com/john.jpg" value={personImageUrl} onChange={(e) => setPersonImageUrl(e.target.value)} />
                                </div>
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
                                <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto text-xs max-h-[70vh]">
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
