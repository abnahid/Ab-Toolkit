
"use client";

import React, { useState, useTransition } from 'react';
import { checkBacklinks } from '@/ai/flows/check-backlinks';
import type { CheckBacklinksOutput, Backlink } from '@/ai/schemas/check-backlinks-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Link, Wand2, ServerCrash, Rss } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BacklinkCheckerPage() {
    const [domain, setDomain] = useState('');
    const [result, setResult] = useState<CheckBacklinksOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheck = async () => {
        if (!domain) {
            toast({
                variant: 'destructive',
                title: 'No Domain Provided',
                description: 'Please enter a domain to check.',
            });
            return;
        }
        
        let domainToCheck = domain.trim();
        try {
          if (domainToCheck.includes('://')) {
            domainToCheck = new URL(domainToCheck).hostname;
          }
          if (domainToCheck.startsWith('www.')) {
            domainToCheck = domainToCheck.slice(4);
          }
        } catch (e) {
            // Ignore and try with raw value
        }


        startChecking(async () => {
            setResult(null);
            try {
                const response = await checkBacklinks({ domain: domainToCheck });
                setResult(response);
                 if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error Checking Backlinks',
                        description: response.error,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error Checking Backlinks',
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
                        <CardTitle>Backlink Checker</CardTitle>
                        <CardDescription>
                            Enter a domain to find its most valuable backlinks, powered by openlinkprofiler.org.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full max-w-lg items-center space-x-2">
                             <Input
                                id="url-input"
                                placeholder="e.g., example.com"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                disabled={isChecking}
                                type="text"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleCheck();
                                }}
                            />
                             <Button onClick={handleCheck} disabled={isChecking}>
                                {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Check Backlinks
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {isChecking && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg text-muted-foreground font-medium">Fetching backlink data...</p>
                        </CardContent>
                    </Card>
                )}

                {!isChecking && !result && (
                    <Card className="shadow-lg h-64">
                        <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                            <Rss className="h-12 w-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-medium">Backlink report will appear here</h3>
                            <p className="text-muted-foreground">Enter a domain above and click "Check Backlinks" to start.</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                             <CardTitle>Results for <span className="text-primary">{result.domain}</span></CardTitle>
                             <CardDescription>{`Found ${result.backlinks.length} backlinks.`}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {result.error && !result.backlinks.length ? (
                                 <Alert variant="destructive">
                                    <ServerCrash className="h-4 w-4" />
                                    <AlertTitle>Error During Check</AlertTitle>
                                    <AlertDescription>
                                        {result.error}
                                    </AlertDescription>
                                </Alert>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Source URL & Anchor Text</TableHead>
                                            <TableHead className="text-center w-[120px]">LIS</TableHead>
                                            <TableHead className="w-[150px]">Date Found</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {result.backlinks.map((link, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="max-w-[400px]">
                                                    <a href={link.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2 font-semibold truncate text-primary">
                                                        {link.sourceUrl}
                                                        <Link className="h-4 w-4" />
                                                    </a>
                                                    <p className="text-muted-foreground truncate italic">"{link.anchorText}"</p>
                                                </TableCell>
                                                <TableCell className="text-center font-medium">{link.linkInfluenceScore}</TableCell>
                                                <TableCell>{link.dateFound}</TableCell>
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
