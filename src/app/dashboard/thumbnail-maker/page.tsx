
"use client";

import React, { useState, useTransition } from 'react';
import { generateThumbnail } from '@/ai/flows/generate-thumbnail';
import type { GenerateThumbnailOutput } from '@/ai/schemas/generate-thumbnail-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Wand2, Download, RectangleEllipsis, Image as ImageIcon } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function ThumbnailMakerPage() {
    const [backgroundImage, setBackgroundImage] = useState<{ src: string; name: string; } | null>(null);
    const [generatedImage, setGeneratedImage] = useState<GenerateThumbnailOutput | null>(null);
    const [title, setTitle] = useState('');
    const [stylePrompt, setStylePrompt] = useState('bold colors, high contrast, intriguing');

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
                setBackgroundImage({
                    src: e.target?.result as string,
                    name: file.name,
                });
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleGenerate = () => {
        if (!title) {
            toast({ variant: 'destructive', title: 'No Title', description: 'Please provide a title for the thumbnail.' });
            return;
        }

        startGenerating(async () => {
            setGeneratedImage(null);
            try {
                const result = await generateThumbnail({
                    title,
                    stylePrompt,
                    imageDataUri: backgroundImage?.src,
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
        if (!generatedImage?.thumbnailDataUri) return;
        const link = document.createElement('a');
        link.href = generatedImage.thumbnailDataUri;
        const extension = generatedImage.thumbnailDataUri.split(';')[0].split('/')[1] || 'png';
        link.download = `${title.replace(/ /g, "_")}_thumbnail.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
                
                <div className="space-y-8">
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>AI Thumbnail Maker</CardTitle>
                            <CardDescription>
                                Create viral thumbnails for your videos. Just provide a title and let the AI do the rest.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">1. Thumbnail Title</Label>
                                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., My Craziest Adventure Yet!" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="style">2. Style Description</Label>
                                <Textarea id="style" value={stylePrompt} onChange={(e) => setStylePrompt(e.target.value)} placeholder="e.g., 'bright colors, surprised face, clickbait'"/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="image-upload">3. Background Image (Optional)</Label>
                                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleGenerate} disabled={isGenerating || !title} className="w-full">
                                {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Generate Thumbnail
                            </Button>
                        </CardFooter>
                    </Card>

                    {backgroundImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Selected Background</CardTitle>
                            </CardHeader>
                            <CardContent className="flex justify-center">
                                <img src={backgroundImage.src} alt="Uploaded Background" className="rounded-md max-h-64 w-auto" />
                            </CardContent>
                        </Card>
                    )}
                </div>

                 <div className="space-y-8">
                    {isGenerating && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Designing a viral thumbnail...</p>
                                <p className="text-sm text-center text-muted-foreground">This may take a moment.</p>
                            </CardContent>
                         </Card>
                    )}

                    {!isGenerating && !generatedImage && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center border-2 border-dashed rounded-lg">
                                <RectangleEllipsis className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Your generated thumbnail will appear here</h3>
                                <p className="text-muted-foreground">Enter a title to get started.</p>
                            </CardContent>
                         </Card>
                    )}
                    
                    {generatedImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Generated Thumbnail</CardTitle>
                            </CardHeader>
                            <CardContent className="flex justify-center">
                                <img src={generatedImage.thumbnailDataUri} alt="Generated Thumbnail" className="rounded-md aspect-video w-full" />
                            </CardContent>
                            <CardFooter>
                                <Button onClick={handleDownload} className="w-full">
                                    <Download className="mr-2" />
                                    Download Thumbnail
                                </Button>
                            </CardFooter>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
