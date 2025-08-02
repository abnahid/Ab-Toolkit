"use client";

import React, { useState, useTransition } from "react";
import { generateOgTags } from "@/ai/flows/generate-og-tags";
import type { GenerateOgTagsInput, GenerateOgTagsOutput } from "@/ai/flows/generate-og-tags";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoaderCircle, Wand2, Copy, Code, Share2 } from "lucide-react";

export default function OpenGraphGeneratorPage() {
  const [formData, setFormData] = useState<GenerateOgTagsInput>({
    title: "",
    description: "",
    imageUrl: "",
    siteName: "",
    twitterHandle: "",
    twitterCardType: "summary_large_image",
  });
  const [generatedResult, setGeneratedResult] = useState<GenerateOgTagsOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleSelectChange = (value: 'summary' | 'summary_large_image') => {
    setFormData(prev => ({ ...prev, twitterCardType: value }));
  };

  const handleGenerate = () => {
    if (!formData.title || !formData.description) {
      toast({
        variant: "destructive",
        title: "Missing Fields",
        description: "Please provide a Title and Description.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateOgTags(formData);
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Tags",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `The HTML tags have been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy the tags.`
      })
    })
  }
  
  const twitterCardImage = formData.imageUrl || "https://placehold.co/600x314.png";
  const ogImage = formData.imageUrl || "https://placehold.co/1200x630.png";


  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
        
        <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Open Graph & Twitter Card Generator</CardTitle>
                <CardDescription>
                  Enter your content details to generate meta tags for social media sharing.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" placeholder="Your Page Title" value={formData.title} onChange={handleInputChange} disabled={isGenerating}/>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="A brief summary of your page" value={formData.description} onChange={handleInputChange} disabled={isGenerating} rows={3}/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input id="imageUrl" placeholder="https://example.com/image.png" value={formData.imageUrl} onChange={handleInputChange} disabled={isGenerating}/>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="siteName">Site Name</Label>
                        <Input id="siteName" placeholder="AB ToolKit" value={formData.siteName} onChange={handleInputChange} disabled={isGenerating}/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="twitterHandle">Twitter Handle</Label>
                        <Input id="twitterHandle" placeholder="@username" value={formData.twitterHandle} onChange={handleInputChange} disabled={isGenerating}/>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="twitterCardType">Twitter Card Type</Label>
                     <Select value={formData.twitterCardType} onValueChange={handleSelectChange} disabled={isGenerating}>
                        <SelectTrigger id="twitterCardType">
                            <SelectValue placeholder="Select card type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="summary">Summary</SelectItem>
                            <SelectItem value="summary_large_image">Summary with Large Image</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
                  {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                  Generate Tags
                </Button>
              </CardFooter>
            </Card>

             {isGenerating && (
                 <Card className="shadow-lg h-full">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Generating social tags...</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg min-h-[200px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Code className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your HTML tags will appear here</h3>
                        <p className="text-muted-foreground">Fill out the form and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <Card className="animate-in fade-in-50">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Generated HTML</CardTitle>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.html)}>
                            <Copy/>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto">
                            <code>
                                {generatedResult.html}
                            </code>
                        </pre>
                    </CardContent>
                </Card>
            )}
        </div>

        <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center flex items-center justify-center gap-2"><Share2 className="w-6 h-6"/> Live Preview</h3>

            {/* Twitter Card Preview */}
            <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-lg">Twitter Preview</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg">
                        <img
                            src={twitterCardImage}
                            alt="Twitter card preview"
                            data-ai-hint="social media post"
                            className={`w-full ${formData.twitterCardType === 'summary_large_image' ? 'aspect-[1.91/1] object-cover' : 'aspect-[1/1] object-cover h-32 w-32 float-left mr-4'}`}
                        />
                         <div className={`p-4 ${formData.twitterCardType === 'summary' ? 'overflow-hidden' : ''}`}>
                            <p className="text-muted-foreground text-sm">example.com</p>
                            <h4 className="font-bold truncate">{formData.title || "Your Title Here"}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">{formData.description || "Your description appears here. It should be compelling and concise."}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

             {/* Open Graph (Facebook/LinkedIn) Preview */}
            <Card className="overflow-hidden">
                 <CardHeader>
                    <CardTitle className="text-lg">Facebook / LinkedIn Preview</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg bg-gray-100 dark:bg-gray-800">
                        <img src={ogImage} alt="Open Graph preview" data-ai-hint="social media post" className="w-full aspect-[1.91/1] object-cover" />
                        <div className="p-4">
                            <p className="text-xs uppercase text-muted-foreground">EXAMPLE.COM</p>
                            <h4 className="font-bold text-lg truncate">{formData.title || "Your Title Here"}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">{formData.description || "Your description appears here. It should be compelling and concise to encourage clicks when shared on social platforms."}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
