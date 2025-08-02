
"use client";

import React, { useState, useTransition } from 'react';
import { getDaPa } from '@/ai/flows/get-da-pa';
import type { GetDaPaOutput } from '@/ai/flows/get-da-pa';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Wand2, ServerCrash, BarChartBig, File, ShieldAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from '@/components/ui/badge';

export default function DaPaCheckerPage() {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState<GetDaPaOutput | null>(null);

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
                const response = await getDaPa({ url: urlToCheck });
                setResult(response);
                 if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error During Check',
                        description: response.error,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error During Check',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };
    
    const renderScoreCard = (title: string, score: string | undefined, icon: React.ReactNode) => {
        const scoreNum = parseInt(score || "0", 10);
        let badgeVariant: "default" | "destructive" = "default";
        if (title === 'Spam Score' && scoreNum > 10) {
            badgeVariant = "destructive";
        }

        return (
            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                        {icon}
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-5xl font-bold">
                        {score || <span className="text-muted-foreground text-2xl">N/A</span>}
                    </div>
                     {title === 'Spam Score' && <Badge variant={badgeVariant} className="mt-2">{score}%</Badge>}
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Domain & Page Authority Checker</CardTitle>
                        <CardDescription>
                            Enter a URL to check its Domain Authority (DA), Page Authority (PA), and Spam Score.
                            <br />
                            <strong className="text-destructive/80 text-xs">Note: This tool uses web scraping for educational purposes and may be unreliable.</strong>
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
                                Check Authority
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Scraping authority scores...</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <BarChartBig className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Authority scores will appear here</h3>
                            <p className="text-muted-foreground">Enter a URL above and click "Check Authority" to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                     <div className="animate-in fade-in-50">
                        {result.error && (
                             <Alert variant="destructive">
                                <ServerCrash className="h-4 w-4" />
                                <AlertTitle>Error Checking Authority</AlertTitle>
                                <AlertDescription>
                                    {result.error}
                                </AlertDescription>
                            </Alert>
                        )}
                        {!result.error && (
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Results for <span className="text-primary break-all">{result.url}</span></CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex flex-col md:flex-row gap-4">
                                        {renderScoreCard("Domain Authority", result.domainAuthority, <BarChartBig/>)}
                                        {renderScoreCard("Page Authority", result.pageAuthority, <File/>)}
                                        {renderScoreCard("Spam Score", result.spamScore, <ShieldAlert/>)}
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                     </div>
                )}
            </div>
        </div>
    );
}
