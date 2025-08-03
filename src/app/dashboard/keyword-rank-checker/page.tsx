
"use client";

import React, { useState, useTransition } from 'react';
import { checkKeywordRank } from '@/ai/flows/check-keyword-rank';
import type { CheckKeywordRankOutput } from '@/ai/flows/check-keyword-rank';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Wand2, ServerCrash, Crown, BarChartBig } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function KeywordRankCheckerPage() {
    const [domain, setDomain] = useState('');
    const [keyword, setKeyword] = useState('');
    const [result, setResult] = useState<CheckKeywordRankOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheck = async () => {
        if (!domain || !keyword) {
            toast({
                variant: 'destructive',
                title: 'Missing Fields',
                description: 'Please enter a domain and a keyword to check.',
            });
            return;
        }

        startChecking(async () => {
            setResult(null);
            try {
                const response = await checkKeywordRank({ domain, keyword });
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

    const renderScoreCard = (title: string, rank: number | undefined, url: string | undefined | null) => {
        return (
            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <BarChartBig/>
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-5xl font-bold">
                        {rank !== undefined ? rank : <span className="text-muted-foreground text-2xl">N/A</span>}
                    </div>
                     {url && <p className="text-sm text-muted-foreground truncate">URL: <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{url}</a></p>}
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Keyword Rank Checker</CardTitle>
                        <CardDescription>
                            Enter a domain and keyword to check its current ranking on Google, Yahoo, and Bing.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                            placeholder="e.g., smallseotools.com"
                            value={domain}
                            onChange={(e) => setDomain(e.target.value)}
                            disabled={isChecking}
                        />
                        <Input
                            placeholder="e.g., seo tools"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            disabled={isChecking}
                        />
                         <Button onClick={handleCheck} disabled={isChecking}>
                            {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                            Check Rank
                        </Button>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Checking rankings...</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <Crown className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Rankings will appear here</h3>
                            <p className="text-muted-foreground">Enter a domain and keyword to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                     <div className="animate-in fade-in-50">
                        {result.error ? (
                             <Alert variant="destructive">
                                <ServerCrash className="h-4 w-4" />
                                <AlertTitle>Error Checking Ranks</AlertTitle>
                                <AlertDescription>
                                    {result.error}
                                </AlertDescription>
                            </Alert>
                        ) : (
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Results for <span className="text-primary">{result.keyword}</span> on <span className="text-primary">{result.domain}</span></CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex flex-col md:flex-row gap-4">
                                        {renderScoreCard("Google", result.google?.rank, result.google?.url)}
                                        {renderScoreCard("Yahoo", result.yahoo?.rank, result.yahoo?.url)}
                                        {renderScoreCard("Bing", result.bing?.rank, result.bing?.url)}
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
