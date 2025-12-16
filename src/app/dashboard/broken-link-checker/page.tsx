
"use client";

import React, { useState, useTransition } from 'react';
import { checkLinksOnPage } from '@/ai/flows/check-links-on-page';
import type { CheckLinksOnPageOutput, LinkStatus } from '@/ai/flows/check-links-on-page';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Link2, Wand2, ServerCrash, AlertTriangle, CheckCircle2, Link as LinkIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BrokenLinkCheckerPage() {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState<CheckLinksOnPageOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheckLinks = async () => {
        if (!url) {
            toast({
                variant: 'destructive',
                title: 'No URL Provided',
                description: 'Please enter a URL to check for broken links.',
            });
            return;
        }

        let urlToCheck = url;
        try {
            // Basic validation and ensuring it has a protocol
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
                const response = await checkLinksOnPage({ url: urlToCheck });
                setResult(response);
                 if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error Checking Links',
                        description: response.error,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error Checking Links',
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
                        <CardTitle>Broken Link Checker (Single Page)</CardTitle>
                        <CardDescription>
                            Enter a URL to scan a single page for broken links (404 errors) and other issues.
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
                                Check Links
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Scanning for links...</p>
                            <p className="text-sm text-center text-muted-foreground">This may take a moment, especially for large pages.</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <Link2 className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Link status results will appear here</h3>
                            <p className="text-muted-foreground">Enter a URL above and click "Check Links" to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                             <CardTitle>Results for <span className="text-primary">{result.scannedUrl}</span></CardTitle>
                             <CardDescription>{`Found ${result.links.length} links. Here's the breakdown:`}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {result.error && !result.links.length ? (
                                 <Alert variant="destructive">
                                    <ServerCrash className="h-4 w-4" />
                                    <AlertTitle>Error Scanning Page</AlertTitle>
                                    <AlertDescription>
                                        {result.error}
                                    </AlertDescription>
                                </Alert>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Link URL</TableHead>
                                            <TableHead className="text-center w-[120px]">Status Code</TableHead>
                                            <TableHead className="w-[150px]">Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {result.links.map((link, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="max-w-[400px] truncate">
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2">
                                                        {link.url}
                                                        <LinkIcon className="h-4 w-4" />
                                                    </a>
                                                </TableCell>
                                                <TableCell className="text-center font-medium">{link.status === 0 ? "N/A" : link.status}</TableCell>
                                                <TableCell className="flex items-center gap-2">
                                                    {getStatusIcon(link.status)}
                                                    <span>{link.statusText}</span>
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
