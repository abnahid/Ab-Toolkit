
"use client";

import React, { useState, useTransition, useCallback } from 'react';
import { optimizeImage } from '@/ai/flows/optimize-image';
import type { OptimizeImageOutput } from '@/ai/flows/optimize-image';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Wand2, Download, FileImage } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

type SupportedFormat = 'webp' | 'png' | 'jpeg';

export default function ImageOptimizerPage() {
    const [originalImage, setOriginalImage] = useState<{ src: string; name: string; size: number; type: string } | null>(null);
    const [optimizedImage, setOptimizedImage] = useState<OptimizeImageOutput | null>(null);
    const [targetFormat, setTargetFormat] = useState<SupportedFormat>('webp');
    const [quality, setQuality] = useState(80);

    const [isOptimizing, startOptimizing] = useTransition();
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
                    type: file.type,
                });
                setOptimizedImage(null); // Reset optimized image on new upload
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleOptimize = () => {
        if (!originalImage) {
            toast({ variant: 'destructive', title: 'No Image', description: 'Please upload an image first.' });
            return;
        }

        startOptimizing(async () => {
            try {
                const result = await optimizeImage({ 
                    imageDataUri: originalImage.src, 
                    targetFormat, 
                    quality 
                });
                if (result.error) {
                     toast({ variant: 'destructive', title: 'Optimization Error', description: result.error });
                     setOptimizedImage(null);
                } else {
                    setOptimizedImage(result);
                }
            } catch (error: any) {
                console.error(error);
                toast({ variant: 'destructive', title: 'Optimization Failed', description: error.message || 'An unexpected error occurred.' });
            }
        });
    };

    const handleDownload = () => {
        if (!optimizedImage?.optimizedImageDataUri) return;
        const link = document.createElement('a');
        link.href = optimizedImage.optimizedImageDataUri;
        const nameParts = originalImage!.name.split('.');
        nameParts.pop(); // remove original extension
        link.download = `${nameParts.join('.')}.${targetFormat}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    const formatBytes = (bytes: number, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    const savingsPercent = originalImage && optimizedImage && optimizedImage.optimizedSize
        ? Math.round(((originalImage.size - optimizedImage.optimizedSize) / originalImage.size) * 100)
        : 0;

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
                
                {/* Left Column: Controls and Original Image */}
                <div className="space-y-8">
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>Image Optimizer</CardTitle>
                            <CardDescription>
                                Upload an image, choose your settings, and let AI compress and convert it for the web.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="image-upload">1. Upload Image</Label>
                                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="format-select">2. Target Format</Label>
                                    <Select value={targetFormat} onValueChange={(v) => setTargetFormat(v as SupportedFormat)}>
                                        <SelectTrigger id="format-select">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="webp">WebP</SelectItem>
                                            <SelectItem value="jpeg">JPEG</SelectItem>
                                            <SelectItem value="png">PNG</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                     <Label htmlFor="quality-slider">3. Quality ({quality})</Label>
                                     <Slider id="quality-slider" min={10} max={100} step={5} value={[quality]} onValueChange={(v) => setQuality(v[0])} disabled={targetFormat === 'png'}/>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleOptimize} disabled={isOptimizing || !originalImage} className="w-full">
                                {isOptimizing ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Optimize Image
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

                {/* Right Column: Optimized Image */}
                 <div className="space-y-8">
                    {isOptimizing && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Optimizing your image...</p>
                                <p className="text-sm text-center text-muted-foreground">This can take a moment for large files.</p>
                            </CardContent>
                         </Card>
                    )}

                    {!isOptimizing && !optimizedImage && (
                         <Card className="shadow-lg h-full min-h-[400px]">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center border-2 border-dashed rounded-lg">
                                <FileImage className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Your optimized image will appear here</h3>
                                <p className="text-muted-foreground">Upload an image and click "Optimize" to start.</p>
                            </CardContent>
                         </Card>
                    )}
                    
                    {optimizedImage && (
                        <Card className="animate-in fade-in-50">
                            <CardHeader>
                                <CardTitle>Optimized Image</CardTitle>
                                {optimizedImage.optimizedSize && (
                                     <CardDescription>
                                        New Size: <span className="font-bold text-foreground">{formatBytes(optimizedImage.optimizedSize)}</span> | 
                                        Savings: <span className="font-bold text-green-600">{savingsPercent}%</span>
                                    </CardDescription>
                                )}
                            </CardHeader>
                            <CardContent>
                                <img src={optimizedImage.optimizedImageDataUri} alt="Optimized" className="rounded-md max-h-96 w-auto mx-auto" />
                            </CardContent>
                            <CardFooter>
                                <Button onClick={handleDownload} className="w-full">
                                    <Download />
                                    Download Optimized Image
                                </Button>
                            </CardFooter>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
