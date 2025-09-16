
"use client";

import React, { useState, useTransition } from 'react';
import { generativeFill } from '@/ai/flows/generative-fill-flow';
import type { GenerativeFillOutput } from '@/ai/schemas/generative-fill-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Wand2, Download, Sparkles, FileImage } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function GenerativeFillPage() {
    const [originalImage, setOriginalImage] = useState<{ src: string; name: string; size: number; } | null>(null);
    const [generatedImage, setGeneratedImage] = useState<GenerativeFillOutput | null>(null);
    const [prompt, setPrompt] = useState('');

    const [isGenerating, startGenerating] = useTransition();
    const { toast } = useToast();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                toast({ variant: 'destructive', title: 'Invalid File Type', description: 'Please upload an image file.' });
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                setOriginalImage({
                    src: e.target?.result as string,
                    name: file.name,
                    size: file.size,
                });
                setGeneratedImage(null); // Reset generated image on new upload
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleGenerate = () => {
        if (!originalImage) {
            toast({ variant: 'destructive', title: 'No Image', description: 'Please upload an image first.' });
            return;
        }
        if (!prompt) {
            toast({ variant: 'destructive', title: 'No Prompt', description: 'Please describe the edit you want to make.' });
            return;
        }

        startGenerating(async () => {
            try {
                const result = await generativeFill({ 
                    imageDataUri: originalImage.src, 
                    prompt,
                });
                if (result.error) {
                     toast({ variant: 'destructive', title: 'Generation Error', description: result.error });
                     setGeneratedImage(null);
                } else {
                    setGeneratedImage(result);
                }
            } catch (error: any) {
                console.error(error);
                toast({ variant: 'destructive', title: 'Generation Failed', description: error.message || 'An unexpected error occurred.' });
            }
        });
    };

    const handleDownload = () => {
        if (!generatedImage?.generatedImageDataUri) return;
        const link = document.createElement('a');
        link.href = generatedImage.generatedImageDataUri;
        const nameParts = originalImage!.name.split('.');
        const extension = generatedImage.generatedImageDataUri.split(';')[0].split('/')[1] || 'png';
        nameParts.pop(); // remove original extension
        link.download = `${nameParts.join('.')}_edited.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    const formatBytes = (bytes: number, decimals = 2) => {
        if (!bytes || bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
                
                {/* Left Column: Controls and Original Image */}
                <div className="space-y-8">
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>AI Generative Fill</CardTitle>
                            <CardDescription>
                                Upload an image, describe your desired change, and let AI edit the image for you.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="image-upload">1. Upload Image</Label>
                                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="prompt">2. Describe Your Edit</Label>
                                <Textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="e.g., 'remove the person in the background', 'add sunglasses to the cat', 'make the sky sunny'"/>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleGenerate} disabled={isGenerating || !originalImage} className="w-full">
                                {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Generate Image
                            </Button>
                        </CardFooter>
                    </Card>

                    {originalImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Original Image</CardTitle>
                                <CardDescription>{originalImage.name} - {formatBytes(originalImage.size)}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <img src={originalImage.src} alt="Original" className="rounded-md max-h-96 w-auto mx-auto" />
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Right Column: Generated Image */}
                 <div className="space-y-8">
                    {isGenerating && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Generating your image...</p>
                                <p className="text-sm text-center text-muted-foreground">This can take a moment for large files.</p>
                            </CardContent>
                         </Card>
                    )}

                    {!isGenerating && !generatedImage && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center border-2 border-dashed rounded-lg">
                                <Sparkles className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Your generated image will appear here</h3>
                                <p className="text-muted-foreground">Upload an image and provide a prompt to start.</p>
                            </CardContent>
                         </Card>
                    )}
                    
                    {generatedImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Generated Image</CardTitle>
                                 <CardDescription>
                                    New Size: <span className="font-bold text-foreground">{formatBytes(generatedImage.generatedSize || 0)}</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <img src={generatedImage.generatedImageDataUri} alt="Generated" className="rounded-md max-h-96 w-auto mx-auto" />
                            </CardContent>
                            <CardFooter>
                                <Button onClick={handleDownload} className="w-full">
                                    <Download className="mr-2" />
                                    Download Generated Image
                                </Button>
                            </CardFooter>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
