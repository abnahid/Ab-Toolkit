
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Copy, Eraser, AlertCircle, CheckCircle,wand2, Wand2, FileJson, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function JsonFormatterPage() {
    const [inputJson, setInputJson] = useState('');
    const [outputJson, setOutputJson] = useState('');
    const [error, setError] = useState<string | null>(null);

    const { toast } = useToast();

    useEffect(() => {
        if (inputJson.trim() === '') {
            setError(null);
            return;
        }
        try {
            JSON.parse(inputJson);
            setError(null);
        } catch (e: any) {
            setError(e.message);
        }
    }, [inputJson]);

    const handleFormat = () => {
        if (error) {
            toast({ variant: 'destructive', title: 'Invalid JSON', description: 'Cannot format invalid JSON. Please fix the errors first.' });
            return;
        }
        if (!inputJson.trim()) return;
        try {
            const parsed = JSON.parse(inputJson);
            setOutputJson(JSON.stringify(parsed, null, 2));
        } catch (e: any) {
            // This should ideally not be hit due to the useEffect validation
            setError(e.message);
            toast({ variant: 'destructive', title: 'Formatting Error', description: e.message });
        }
    };
    
    const handleMinify = () => {
        if (error) {
            toast({ variant: 'destructive', title: 'Invalid JSON', description: 'Cannot minify invalid JSON. Please fix the errors first.' });
            return;
        }
        if (!inputJson.trim()) return;
        try {
            const parsed = JSON.parse(inputJson);
            setOutputJson(JSON.stringify(parsed));
        } catch (e: any) {
            setError(e.message);
            toast({ variant: 'destructive', title: 'Minify Error', description: e.message });
        }
    };

    const handleCopy = (text: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            toast({ title: 'Copied to Clipboard' });
        }).catch(() => {
            toast({ variant: 'destructive', title: 'Failed to Copy' });
        });
    };

    const handleClear = () => {
        setInputJson('');
        setOutputJson('');
        setError(null);
    };

    return (
        <div className="p-4 md:p-8">
            <div className="mx-auto max-w-7xl">
                <Card className="shadow-lg mb-8">
                    <CardHeader>
                        <CardTitle>JSON Formatter & Validator</CardTitle>
                        <CardDescription>
                            Paste your JSON below to format, minify, and validate it. Errors will be shown automatically.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         {error ? (
                            <Alert variant="destructive" className="mb-4">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Invalid JSON</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        ) : (
                           inputJson.trim() && (
                             <Alert variant="success" className="mb-4">
                                <CheckCircle className="h-4 w-4" />
                                <AlertTitle>Valid JSON</AlertTitle>
                                <AlertDescription>The JSON structure is valid.</AlertDescription>
                            </Alert>
                           )
                        )}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                             <div className="grid gap-2">
                                <Label htmlFor="input-json" className="text-lg font-semibold">Input JSON</Label>
                                <Textarea
                                    id="input-json"
                                    placeholder='{ "key": "paste your json here" }'
                                    value={inputJson}
                                    onChange={(e) => setInputJson(e.target.value)}
                                    rows={15}
                                    className={`font-mono ${error ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                                />
                            </div>
                           <div className="grid gap-2">
                                <Label htmlFor="output-json" className="text-lg font-semibold">Output</Label>
                                <Textarea
                                    id="output-json"
                                    readOnly
                                    placeholder="Formatted JSON will appear here"
                                    value={outputJson}
                                    rows={15}
                                    className="font-mono bg-secondary/50"
                                />
                            </div>
                        </div>
                    </CardContent>
                     <CardFooter className="flex-wrap gap-2 justify-between">
                       <div className="flex gap-2">
                         <Button onClick={handleFormat} disabled={!!error || !inputJson}>
                           <Wand2 className="mr-2" /> Format
                         </Button>
                          <Button onClick={handleMinify} disabled={!!error || !inputJson} variant="outline">
                           <ArrowRight className="mr-2" /> Minify
                         </Button>
                         <Button onClick={() => handleCopy(outputJson)} disabled={!outputJson} variant="secondary">
                           <Copy className="mr-2" /> Copy Output
                         </Button>
                       </div>
                        <Button onClick={handleClear} variant="destructive">
                           <Eraser className="mr-2" /> Clear All
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
