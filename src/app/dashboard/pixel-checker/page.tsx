"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

const MAX_TITLE_WIDTH_PX = 600;
const MAX_DESC_WIDTH_PX = 960;

export default function PixelCheckerPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [titleWidth, setTitleWidth] = useState(0);
    const [descriptionWidth, setDescriptionWidth] = useState(0);

    const titleRef = useRef<HTMLSpanElement>(null);
    const descriptionRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (titleRef.current) {
            setTitleWidth(Math.round(titleRef.current.offsetWidth));
        }
    }, [title]);

    useEffect(() => {
        if (descriptionRef.current) {
            setDescriptionWidth(Math.round(descriptionRef.current.offsetWidth));
        }
    }, [description]);

    const titleProgress = Math.min((titleWidth / MAX_TITLE_WIDTH_PX) * 100, 100);
    const descriptionProgress = Math.min((descriptionWidth / MAX_DESC_WIDTH_PX) * 100, 100);
    
    const getProgressColor = (width: number, maxWidth: number) => {
        if (width > maxWidth) return 'bg-destructive';
        if (width > maxWidth * 0.9) return 'bg-yellow-500';
        return 'bg-green-500';
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Title & Meta Description Pixel Checker</CardTitle>
                        <CardDescription>
                            Check the pixel length of your title and meta description to ensure they don't get cut off in Google's search results. Titles are typically cut off after 600px, and descriptions after 960px.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="space-y-2">
                            <Label htmlFor="title-input" className="text-lg font-semibold">Title</Label>
                            <Input
                                id="title-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter your title here"
                                className="text-base"
                            />
                            <div className="text-sm text-muted-foreground mt-2 flex justify-between items-center">
                                <span>
                                    Pixel Width: <strong className="text-foreground">{titleWidth}px</strong> / {MAX_TITLE_WIDTH_PX}px
                                </span>
                                <span>
                                    Character Count: <strong className="text-foreground">{title.length}</strong>
                                </span>
                            </div>
                            <Progress value={titleProgress} indicatorClassName={getProgressColor(titleWidth, MAX_TITLE_WIDTH_PX)} />

                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description-input" className="text-lg font-semibold">Meta Description</Label>
                            <Textarea
                                id="description-input"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter your meta description here"
                                rows={5}
                                className="text-base"
                            />
                            <div className="text-sm text-muted-foreground mt-2 flex justify-between items-center">
                                <span>
                                    Pixel Width: <strong className="text-foreground">{descriptionWidth}px</strong> / {MAX_DESC_WIDTH_PX}px
                                </span>
                                <span>
                                    Character Count: <strong className="text-foreground">{description.length}</strong>
                                </span>
                            </div>
                             <Progress value={descriptionProgress} indicatorClassName={getProgressColor(descriptionWidth, MAX_DESC_WIDTH_PX)} />
                        </div>
                    </CardContent>
                </Card>

                 <div className="mt-8 p-6 bg-secondary rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Live SERP Preview</h3>
                    <div className="p-4 bg-background rounded-md shadow-sm border">
                        <div>
                             <span className="text-sm text-muted-foreground">https://example.com › your-page</span>
                            <h3 className="text-blue-600 text-xl font-medium truncate" style={{fontFamily: 'arial, sans-serif'}}>
                                {title || "Your Example Title Here"}
                            </h3>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1" style={{fontFamily: 'arial, sans-serif', lineHeight: 1.57}}>
                           {description || "Your meta description will appear here. Write something compelling to attract users to click on your link in the search results."}
                        </p>
                    </div>
                </div>

            </div>
            
            {/* Hidden elements for width calculation. These styles mimic Google's SERP fonts. */}
            <div className="absolute top-[-9999px] left-[-9999px] whitespace-nowrap invisible" aria-hidden="true">
                <span ref={titleRef} style={{ fontSize: '20px', fontFamily: 'arial, sans-serif' }}>{title}</span>
                <span ref={descriptionRef} style={{ fontSize: '14px', fontFamily: 'arial, sans-serif' }}>{description}</span>
            </div>
        </div>
    );
}