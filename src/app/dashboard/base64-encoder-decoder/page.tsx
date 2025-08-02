
"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUp, Eraser } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Base64EncoderDecoderPage() {
    const [decodedText, setDecodedText] = useState('');
    const [encodedText, setEncodedText] = useState('');
    const { toast } = useToast();

    const handleEncode = () => {
        try {
            const encoded = btoa(decodedText);
            setEncodedText(encoded);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Encoding Error',
                description: 'Could not encode the input. Please ensure it is a valid string.',
            });
        }
    };

    const handleDecode = () => {
        try {
            const decoded = atob(encodedText);
            // Check for invalid characters that might not be caught by atob in all browsers
             if (/[^\u0000-\u007F]/.test(decoded)) {
                throw new Error('Invalid character in decoded string');
            }
            setDecodedText(decoded);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Decoding Error',
                description: 'The input is not a valid Base64 string. Please check the input and try again.',
            });
        }
    };

    const handleClear = () => {
        setDecodedText('');
        setEncodedText('');
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Base64 Encoder / Decoder</CardTitle>
                        <CardDescription>
                            Easily encode your data into a Base64 string or decode a Base64 string back to its original format.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="decoded-text" className="text-lg font-semibold">Decoded (Original Text)</Label>
                            <Textarea
                                id="decoded-text"
                                placeholder="Enter text to encode..."
                                value={decodedText}
                                onChange={(e) => setDecodedText(e.target.value)}
                                rows={8}
                                className="font-mono"
                            />
                        </div>
                        
                        <div className="flex items-center justify-center gap-4">
                            <Button onClick={handleEncode} variant="outline">
                                <ArrowDown className="mr-2" /> Encode
                            </Button>
                            <Button onClick={handleDecode} variant="outline">
                               <ArrowUp className="mr-2" /> Decode
                            </Button>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="encoded-text" className="text-lg font-semibold">Encoded (Base64 String)</Label>
                            <Textarea
                                id="encoded-text"
                                placeholder="Enter Base64 to decode..."
                                value={encodedText}
                                onChange={(e) => setEncodedText(e.target.value)}
                                rows={8}
                                className="font-mono"
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleClear} variant="destructive" className="w-full md:w-auto">
                            <Eraser className="mr-2"/> Clear All
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
