
"use client";

import React, { useState, useTransition } from 'react';
import { checkAccessibility } from '@/ai/flows/check-accessibility';
import type { CheckAccessibilityOutput, AccessibilityIssue } from '@/ai/schemas/check-accessibility-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Wand2, ServerCrash, ShieldAlert, ShieldCheck, ShieldHalf, ShieldQuestion } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from '@/components/ui/badge';

export default function AccessibilityCheckerPage() {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState<CheckAccessibilityOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheck = async () => {
        let urlToCheck = url;
        try {
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                urlToCheck = `https://${url}`;
            }
            new URL(urlToCheck);
        } catch (e) {
            toast({
                variant: 'destructive',
                title: 'Invalid URL',
                description: 'Please enter a valid URL.',
            });
            return;
        }

        startChecking(async () => {
            setResult(null);
            try {
                const response = await checkAccessibility({ url: urlToCheck });
                setResult(response);
                 if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error Scanning Page',
                        description: response.error,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error During Scan',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };

    const getSeverityBadge = (severity: AccessibilityIssue['severity']) => {
        switch (severity) {
            case 'Critical':
                return <Badge variant="destructive" className="capitalize">{severity}</Badge>;
            case 'Serious':
                return <Badge variant="destructive" className="bg-orange-500 hover:bg-orange-600 capitalize">{severity}</Badge>;
            case 'Moderate':
                return <Badge variant="secondary" className="bg-yellow-500 text-black hover:bg-yellow-600 capitalize">{severity}</Badge>;
            case 'Minor':
                return <Badge variant="outline" className="capitalize">{severity}</Badge>;
            default:
                return <Badge variant="outline">{severity}</Badge>;
        }
    };
    
     const getSeverityIcon = (severity: AccessibilityIssue['severity']) => {
        switch (severity) {
            case 'Critical':
                return <ShieldAlert className="h-5 w-5 text-destructive" />;
            case 'Serious':
                return <ShieldAlert className="h-5 w-5 text-orange-500" />;
            case 'Moderate':
                return <ShieldHalf className="h-5 w-5 text-yellow-500" />;
            case 'Minor':
                return <ShieldQuestion className="h-5 w-5 text-muted-foreground" />;
            default:
                return <ShieldQuestion className="h-5 w-5 text-muted-foreground" />;
        }
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>AI-Powered Accessibility Checker</CardTitle>
                        <CardDescription>
                            Enter a URL to scan the page for common accessibility issues based on its HTML. This tool provides a first-pass analysis and is not a substitute for a comprehensive audit.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full max-w-lg items-center space-x-2">
                             <Input
                                id="url-input"
                                placeholder="e.g., https://example.com"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                disabled={isChecking}
                                type="url"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleCheck();
                                }}
                            />
                             <Button onClick={handleCheck} disabled={isChecking}>
                                {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Scan Page
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Analyzing HTML for issues...</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <ShieldCheck className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Accessibility report will appear here</h3>
                            <p className="text-muted-foreground">Enter a URL above and click "Scan Page" to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                             <CardTitle>Results for <span className="text-primary">{result.scannedUrl}</span></CardTitle>
                             <CardDescription>{result.issues.length > 0 ? `Found ${result.issues.length} potential issues.` : "No major accessibility issues were automatically detected. Good job!"}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {result.error && (
                                 <Alert variant="destructive">
                                    <ServerCrash className="h-4 w-4" />
                                    <AlertTitle>Error Scanning Page</AlertTitle>
                                    <AlertDescription>
                                        {result.error}
                                    </AlertDescription>
                                </Alert>
                            )}
                            
                            {result.issues.length === 0 && !result.error && (
                                <div className="text-center p-12 text-green-600 border-2 border-dashed border-green-400 rounded-lg">
                                    <ShieldCheck className="h-16 w-16 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold">Great!</h3>
                                    <p>The AI didn't find any of the common accessibility issues it was looking for.</p>
                                </div>
                            )}

                            {result.issues.length > 0 && (
                               <Accordion type="single" collapsible className="w-full space-y-4">
                                    {result.issues.map((issue, index) => (
                                       <Card key={index} className="overflow-hidden">
                                           <AccordionItem value={`item-${index}`} className="border-b-0">
                                                <AccordionTrigger className="p-4 hover:no-underline font-semibold text-left">
                                                    <div className="flex items-start md:items-center gap-4 w-full">
                                                        {getSeverityIcon(issue.severity)}
                                                        <span className="flex-1">{issue.description}</span>
                                                        <div className="hidden md:block">
                                                            {getSeverityBadge(issue.severity)}
                                                        </div>
                                                    </div>
                                                </AccordionTrigger>
                                                <AccordionContent className="p-4 pt-0">
                                                   <div className="pl-9 space-y-4">
                                                        <div>
                                                            <h4 className="font-semibold mb-2">Problematic Code</h4>
                                                            <pre className="bg-secondary p-2 rounded-md text-secondary-foreground overflow-x-auto text-xs">
                                                                <code>
                                                                    {issue.snippet}
                                                                </code>
                                                            </pre>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold mb-2">Recommendation</h4>
                                                            <p className="text-muted-foreground">{issue.recommendation}</p>
                                                        </div>
                                                   </div>
                                                </AccordionContent>
                                           </AccordionItem>
                                       </Card>
                                    ))}
                                </Accordion>
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
