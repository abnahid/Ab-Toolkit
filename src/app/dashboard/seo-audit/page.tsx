
"use client";

import React, { useState, useTransition } from 'react';
import { generateSeoAudit } from '@/ai/flows/generate-seo-audit';
import type { GenerateSeoAuditOutput } from '@/ai/schemas/generate-seo-audit-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Wand2, ServerCrash, CheckCircle, AlertTriangle, FileText, Heading1, Heading2, Image as ImageIcon, Link } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const StatusIcon = ({ status }: { status: 'good' | 'average' | 'bad' }) => {
    if (status === 'good') return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (status === 'average') return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    if (status === 'bad') return <AlertTriangle className="h-5 w-5 text-destructive" />;
    return null;
}

const AuditListItem = ({ status, text }: { status: 'good' | 'average' | 'bad', text: string }) => (
    <li className="flex items-start gap-3">
        <StatusIcon status={status} />
        <span className="flex-1">{text}</span>
    </li>
);

export default function SeoAuditPage() {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState<GenerateSeoAuditOutput | null>(null);

    const [isAuditing, startAuditing] = useTransition();
    const { toast } = useToast();

    const handleAudit = async () => {
        let urlToAudit = url;
        try {
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                urlToAudit = `https://${url}`;
            }
            new URL(urlToAudit);
        } catch (e) {
            toast({
                variant: 'destructive',
                title: 'Invalid URL',
                description: 'Please enter a valid URL.',
            });
            return;
        }

        startAuditing(async () => {
            setResult(null);
            try {
                const response = await generateSeoAudit({ url: urlToAudit });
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
                    title: 'Error During Audit',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Mini SEO Audit Tool</CardTitle>
                        <CardDescription>
                            Enter a URL to get a basic on-page SEO audit. This tool provides a high-level overview of key elements.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full max-w-lg items-center space-x-2">
                             <Input
                                id="url-input"
                                placeholder="e.g., https://example.com"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                disabled={isAuditing}
                                type="url"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleAudit();
                                }}
                            />
                             <Button onClick={handleAudit} disabled={isAuditing}>
                                {isAuditing ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Audit Page
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isAuditing && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Performing SEO audit...</p>
                        </CardContent>
                    </Card>
                )}

                {!isAuditing && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <FileText className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Your SEO audit report will appear here</h3>
                            <p className="text-muted-foreground">Enter a URL above and click "Audit Page" to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <div className="animate-in fade-in-50 space-y-8">
                        {result.error && (
                            <Alert variant="destructive">
                                <ServerCrash className="h-4 w-4" />
                                <AlertTitle>Error During Audit</AlertTitle>
                                <AlertDescription>{result.error}</AlertDescription>
                            </Alert>
                        )}
                        {!result.error && result.onPageBasics && (
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><FileText /> On-Page Basics</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        <AuditListItem status={result.onPageBasics.title.status} text={`Title Tag: ${result.onPageBasics.title.content} (${result.onPageBasics.title.length} chars)`} />
                                        <AuditListItem status={result.onPageBasics.metaDescription.status} text={`Meta Description: ${result.onPageBasics.metaDescription.content} (${result.onPageBasics.metaDescription.length} chars)`} />
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                        {!result.error && result.contentAnalysis && (
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Heading1 /> Content Analysis</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        <AuditListItem status={result.contentAnalysis.h1.status} text={`H1 Tag: ${result.contentAnalysis.h1.count} found. Content: "${result.contentAnalysis.h1.content.join('", "')}"`} />
                                        <AuditListItem status={result.contentAnalysis.h2.status} text={`H2 Tags: ${result.contentAnalysis.h2.count} found.`} />
                                         <AuditListItem status={'good'} text={`Word Count: ${result.contentAnalysis.wordCount} words found.`} />
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                        {!result.error && result.imageAnalysis && (
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><ImageIcon /> Image Analysis</CardTitle>
                                </CardHeader>
                                <CardContent>
                                     <ul className="space-y-3">
                                        <AuditListItem status={result.imageAnalysis.missingAlts.status} text={`${result.imageAnalysis.missingAlts.count} images are missing alt tags.`} />
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                         {!result.error && result.linkAnalysis && (
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Link /> Link Analysis</CardTitle>
                                </CardHeader>
                                <CardContent>
                                     <ul className="space-y-3">
                                        <AuditListItem status={'good'} text={`Found ${result.linkAnalysis.internalLinks} internal links.`} />
                                        <AuditListItem status={'good'} text={`Found ${result.linkAnalysis.externalLinks} external links.`} />
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

