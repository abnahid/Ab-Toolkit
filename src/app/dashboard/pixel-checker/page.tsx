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
            setTitleWidth(titleRef.current.offsetWidth);
        }
    }, [title]);

    useEffect(() => {
        if (descriptionRef.current) {
            setDescriptionWidth(descriptionRef.current.offsetWidth);
        }
    }, [description]);

    const titleProgress = Math.min((titleWidth / MAX_TITLE_WIDTH_PX) * 100, 100);
    const descriptionProgress = Math.min((descriptionWidth / MAX_DESC_WIDTH_PX) * 100, 100);

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Title & Meta Description Pixel Checker</CardTitle>
                        <CardDescription>
                            Check the pixel length of your title and meta description to ensure they fit within Google's display limits.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title-input">Title</Label>
                            <Input
                                id="title-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter your title here"
                            />
                            <div className="text-sm text-muted-foreground mt-2 flex justify-between items-center">
                                <span>
                                    Pixel Width: <strong>{titleWidth}px</strong> / {MAX_TITLE_WIDTH_PX}px
                                </span>
                                <span>
                                    Character Count: <strong>{title.length}</strong>
                                </span>
                            </div>
                            <Progress value={titleProgress} className={titleWidth > MAX_TITLE_WIDTH_PX ? 'bg-destructive' : ''} />

                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description-input">Meta Description</Label>
                            <Textarea
                                id="description-input"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter your meta description here"
                                rows={4}
                            />
                            <div className="text-sm text-muted-foreground mt-2 flex justify-between items-center">
                                <span>
                                    Pixel Width: <strong>{descriptionWidth}px</strong> / {MAX_DESC_WIDTH_PX}px
                                </span>
                                <span>
                                    Character Count: <strong>{description.length}</strong>
                                </span>
                            </div>
                             <Progress value={descriptionProgress} className={descriptionWidth > MAX_DESC_WIDTH_PX ? 'bg-destructive' : ''} />
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            {/* Hidden elements for width calculation */}
            <div className="absolute top-[-9999px] left-[-9999px] whitespace-nowrap">
                <span ref={titleRef} className="text-lg" style={{ fontFamily: 'arial,sans-serif', fontWeight: 400 }}>{title}</span>
                <span ref={descriptionRef} className="text-sm" style={{ fontFamily: 'arial,sans-serif' }}>{description}</span>
            </div>
        </div>
    );
}