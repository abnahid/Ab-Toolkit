
"use client";

import React, { useState, useTransition } from 'react';
import { findBrokenLinks } from '@/ai/flows/find-broken-links';
import type { FindBrokenLinksOutput, LinkCheckResult } from '@/ai/schemas/find-broken-links-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Link2, Wand2, ServerCrash, AlertTriangle, CheckCircle2, Link as LinkIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BrokenLinkCheckerPage() {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState<FindBrokenLinksOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheckLinks = async () => {
        if (!url) {
            toast({
                variant: 'destructive',
                title: 'No URL Provided',
                description: 'Please enter a starting URL to crawl.',
            });
            return;
        }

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
                const response = await findBrokenLinks({ startUrl: urlToCheck });
                setResult(response);
                 if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error During Crawl',
                        description: response.error,
                    });
                } else if (response.brokenLinks.length === 0) {
                     toast({
                        title: 'No Broken Links Found!',
                        description: `Crawled ${response.totalPagesCrawled} pages and checked ${response.totalLinksChecked} links. Everything looks good.`,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error During Crawl',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };

    const getStatusIcon = (status: number) => {
        if (status >= 200 && status < 300) return <CheckCircle2 className="h-5 w-5 text-green-500" />;
        if (status >= 400 || status === 0) return <AlertTriangle className="h-5 w-5 text-destructive" />;
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>404 Error & Broken Link Checker</CardTitle>
                        <CardDescription>
                            Enter a starting URL and our AI will crawl your website to find broken links. It will check up to 25 pages.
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
                                  if (e.key === 'Enter') handleCheckLinks();
                                }}
                            />
                             <Button onClick={handleCheckLinks} disabled={isChecking}>
                                {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Find Broken Links
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg min-h-[20rem]">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Crawling your site...</p>
                            <p className="text-sm text-center text-muted-foreground">This may take a few minutes. Please don't navigate away.</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg min-h-[20rem]">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <Link2 className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Broken link report will appear here</h3>
                            <p className="text-muted-foreground">Enter a URL to start crawling.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                             <CardTitle>Crawl Complete for <span className="text-primary">{result.crawledUrl}</span></CardTitle>
                             <CardDescription>{`Crawled ${result.totalPagesCrawled} pages, checked ${result.totalLinksChecked} unique links, and found ${result.brokenLinks.length} issues.`}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {result.error && (
                                 <Alert variant="destructive">
                                    <ServerCrash className="h-4 w-4" />
                                    <AlertTitle>Error During Crawl</AlertTitle>
                                    <AlertDescription>
                                        {result.error}
                                    </AlertDescription>
                                </Alert>
                            )}
                            
                            {result.brokenLinks.length === 0 && !result.error && (
                                <div className="text-center p-12 text-green-600 border-2 border-dashed border-green-400 rounded-lg">
                                    <CheckCircle2 className="h-16 w-16 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold">No Broken Links Found!</h3>
                                </div>
                            )}

                            {result.brokenLinks.length > 0 && (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Broken Link URL</TableHead>
                                            <TableHead>Found On</TableHead>
                                            <TableHead className="text-center w-[120px]">Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {result.brokenLinks.map((link, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="max-w-[300px] truncate">
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2 font-semibold">
                                                        {link.url}
                                                    </a>
                                                </TableCell>
                                                <TableCell className="max-w-[300px] truncate">
                                                    <a href={link.foundOn} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2 text-muted-foreground">
                                                         <LinkIcon className="h-4 w-4" />
                                                        {link.foundOn}
                                                    </a>
                                                </TableCell>
                                                <TableCell className="text-center font-medium">
                                                     <div className="flex items-center justify-center gap-2">
                                                        {getStatusIcon(link.status)}
                                                        <span>{link.status === 0 ? 'Error' : link.status}</span>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
