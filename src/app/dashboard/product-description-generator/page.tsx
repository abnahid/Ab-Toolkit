
"use client";

import React, { useState, useTransition } from "react";
import { generateProductDescription } from "@/ai/flows/generate-product-description";
import type { GenerateProductDescriptionOutput } from "@/ai/flows/generate-product-description";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoaderCircle, Wand2, Copy, FileText, ShoppingBag } from "lucide-react";

export default function ProductDescriptionGeneratorPage() {
  const [productName, setProductName] = useState("");
  const [features, setFeatures] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [tone, setTone] = useState("persuasive");
  const [generatedResult, setGeneratedResult] = useState<GenerateProductDescriptionOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!productName || !features || !targetAudience) {
      toast({
        variant: "destructive",
        title: "Missing Fields",
        description: "Please fill in the product name, features, and target audience.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateProductDescription({ productName, features, targetAudience, tone });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Description",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: "The product description has been copied."
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy the description."
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShoppingBag /> AI Product Description Generator</CardTitle>
            <CardDescription>
              Fill in the details to generate a persuasive product description.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="product-name">Product Name</Label>
                <Input
                    id="product-name"
                    placeholder="e.g., 'Ergo-Comfort Office Chair'"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="features">Key Features</Label>
                <Textarea
                    id="features"
                    placeholder="e.g., 'Adjustable lumbar support, breathable mesh back, memory foam seat'"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                    disabled={isGenerating}
                    rows={4}
                />
                 <p className="text-xs text-muted-foreground">Tip: List features separated by commas or on new lines.</p>
            </div>
             <div className="space-y-2">
                <Label htmlFor="target-audience">Target Audience</Label>
                <Input
                    id="target-audience"
                    placeholder="e.g., 'Remote workers, office professionals'"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    disabled={isGenerating}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="tone-style">Tone</Label>
                 <Select value={tone} onValueChange={setTone} disabled={isGenerating}>
                    <SelectTrigger id="tone-style">
                        <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="persuasive">Persuasive</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="playful">Playful</SelectItem>
                        <SelectItem value="luxurious">Luxurious</SelectItem>
                         <SelectItem value="technical">Technical</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Description
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Crafting your description...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is finding the right words. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your product description will appear here</h3>
                        <p className="text-muted-foreground">Fill out the form on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <Card className="animate-in fade-in-50">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Generated Description</CardTitle>
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedResult.description)}>
                            <Copy />
                        </Button>
                    </CardHeader>
                    <CardContent>
                         <Textarea
                            readOnly
                            value={generatedResult.description}
                            className="h-96 text-base bg-secondary/50"
                         />
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
