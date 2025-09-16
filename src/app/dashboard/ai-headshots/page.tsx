
"use client";

import React, { useState, useTransition } from 'react';
import { generateHeadshot } from '@/ai/flows/generate-headshot';
import type { GenerateHeadshotOutput } from '@/ai/schemas/generate-headshot-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Wand2, Download, UserSquare2, Image as ImageIcon } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const backgroundColors = [
    { name: 'White', value: '#FFFFFF' },
    { name: 'Light Gray', value: '#F0F0F0' },
    { name: 'Blue', value: '#DCEAF7' },
    { name: 'Dark Gray', value: '#333333' },
];

const aspectRatios = [
    { name: 'Square (1:1)', value: '1:1' },
    { name: 'BD Passport (WIP)', value: 'bd-passport', disabled: true },
    { name: 'US Passport (WIP)', value: 'us-passport', disabled: true },
    { name: 'UK Passport (WIP)', value: 'uk-passport', disabled: true },
]

export default function AiHeadshotsPage() {
    const [originalImage, setOriginalImage] = useState<{ src: string; name: string; } | null>(null);
    const [generatedImage, setGeneratedImage] = useState<GenerateHeadshotOutput | null>(null);
    const [backgroundColor, setBackgroundColor] = useState(backgroundColors[0].value);
    const [aspectRatio, setAspectRatio] = useState(aspectRatios[0].value);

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
                });
                setGeneratedImage(null);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleGenerate = () => {
        if (!originalImage) {
            toast({ variant: 'destructive', title: 'No Image', description: 'Please upload an image first.' });
            return;
        }

        startGenerating(async () => {
            try {
                const result = await generateHeadshot({ 
                    imageDataUri: originalImage.src, 
                    backgroundColor: backgroundColor,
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
        if (!generatedImage?.headshotDataUri) return;
        const link = document.createElement('a');
        link.href = generatedImage.headshotDataUri;
        const nameParts = originalImage!.name.split('.');
        const extension = generatedImage.headshotDataUri.split(';')[0].split('/')[1] || 'png';
        nameParts.pop();
        link.download = `${nameParts.join('.')}_headshot.${extension}`;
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
                            <CardTitle>AI Headshot Generator</CardTitle>
                            <CardDescription>
                                Create professional headshots by automatically removing the background and adding a clean, solid color.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="image-upload">1. Upload Your Photo</Label>
                                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
                            </div>
                            <div className="space-y-3">
                                <Label>2. Choose Background Color</Label>
                                <RadioGroup defaultValue={backgroundColor} onValueChange={setBackgroundColor} className="flex flex-wrap gap-2">
                                    {backgroundColors.map(color => (
                                        <Label key={color.value} htmlFor={color.value} className="flex items-center gap-2 cursor-pointer rounded-lg border p-2 has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary">
                                             <RadioGroupItem value={color.value} id={color.value} className="sr-only" />
                                             <span style={{ backgroundColor: color.value }} className="h-6 w-6 rounded-full border"></span>
                                             {color.name}
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </div>
                             <div className="space-y-3">
                                <Label>3. Choose Size/Aspect Ratio</Label>
                                <RadioGroup defaultValue={aspectRatio} onValueChange={setAspectRatio} className="flex flex-wrap gap-2">
                                     {aspectRatios.map(ratio => (
                                        <Label key={ratio.value} htmlFor={ratio.value} className={`flex items-center gap-2 cursor-pointer rounded-lg border p-2 ${ratio.disabled ? 'opacity-50 cursor-not-allowed' : 'has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary'}`}>
                                             <RadioGroupItem value={ratio.value} id={ratio.value} className="sr-only" disabled={ratio.disabled}/>
                                             {ratio.name}
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleGenerate} disabled={isGenerating || !originalImage} className="w-full">
                                {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Generate Headshot
                            </Button>
                        </CardFooter>
                    </Card>

                    {originalImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Original Image</CardTitle>
                            </CardHeader>
                            <CardContent className="flex justify-center">
                                <img src={originalImage.src} alt="Original" className="rounded-md max-h-96 w-auto" />
                            </CardContent>
                        </Card>
                    )}
                </div>

                 <div className="space-y-8">
                    {isGenerating && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Generating your headshot...</p>
                                <p className="text-sm text-center text-muted-foreground">This may take a moment.</p>
                            </CardContent>
                         </Card>
                    )}

                    {!isGenerating && !generatedImage && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center border-2 border-dashed rounded-lg">
                                <UserSquare2 className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Your generated headshot will appear here</h3>
                                <p className="text-muted-foreground">Upload an image and choose your options to start.</p>
                            </CardContent>
                         </Card>
                    )}
                    
                    {generatedImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Generated Headshot</CardTitle>
                            </CardHeader>
                            <CardContent className="flex justify-center">
                                <img src={generatedImage.headshotDataUri} alt="Generated Headshot" className="rounded-md max-h-96 w-auto" />
                            </CardContent>
                            <CardFooter>
                                <Button onClick={handleDownload} className="w-full">
                                    <Download className="mr-2" />
                                    Download Headshot
                                </Button>
                            </CardFooter>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
