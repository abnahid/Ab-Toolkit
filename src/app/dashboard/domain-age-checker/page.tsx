
"use client";

import React, { useState, useTransition } from 'react';
import { getDomainAge } from '@/ai/flows/get-domain-age';
import type { GetDomainAgeOutput } from '@/ai/flows/get-domain-age';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoaderCircle, Clock, Wand2, ServerCrash, CalendarDays, History } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function DomainAgeCheckerPage() {
    const [domain, setDomain] = useState('');
    const [result, setResult] = useState<GetDomainAgeOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheckDomain = async () => {
        if (!domain) {
            toast({
                variant: 'destructive',
                title: 'No Domain Provided',
                description: 'Please enter a domain name to check its age.',
            });
            return;
        }

        // Clean the domain before sending it to the backend
        let domainToCheck = domain.trim();
        try {
          // If the user enters a full URL, extract the hostname
          if (domainToCheck.includes('://')) {
            domainToCheck = new URL(domainToCheck).hostname;
          }
          // Remove "www." if it exists
          if (domainToCheck.startsWith('www.')) {
            domainToCheck = domainToCheck.slice(4);
          }
        } catch (e) {
            // Let's just continue with the input, it might be a valid domain name already
            console.error("Could not parse URL, attempting with raw value.");
        }


        startChecking(async () => {
            setResult(null);
            try {
                const response = await getDomainAge({ domain: domainToCheck });
                setResult(response);
                if (response.error) {
                    toast({
                        variant: 'destructive',
                        title: 'Error Checking Domain',
                        description: response.error,
                    });
                }
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error Checking Domain',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-3">

                <Card className="shadow-lg lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Domain Age Checker</CardTitle>
                        <CardDescription>
                            Enter a domain name to find out how old it is.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="domain-input">Domain Name</Label>
                            <Input
                                id="domain-input"
                                placeholder="e.g., example.com"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                disabled={isChecking}
                                type="text"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    handleCheckDomain();
                                  }
                                }}
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleCheckDomain} disabled={isChecking} className="w-full">
                            {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                            Check Domain Age
                        </Button>
                    </CardFooter>
                </Card>

                <div className="lg:col-span-2">
                    {isChecking && (
                        <Card className="shadow-lg h-full">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Checking domain age...</p>
                                <p className="text-sm text-center text-muted-foreground">This may take a moment.</p>
                            </CardContent>
                        </Card>
                    )}

                    {!isChecking && !result && (
                        <Card className="shadow-lg h-full">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                                <Clock className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Domain age results will appear here</h3>
                                <p className="text-muted-foreground">Enter a domain on the left and click "Check" to start.</p>
                            </CardContent>
                        </Card>
                    )}

                    {result && (
                        <div className="space-y-6 animate-in fade-in-50">
                            {result.error && !result.creationDate ? (
                                <Alert variant="destructive">
                                    <ServerCrash className="h-4 w-4" />
                                    <AlertTitle>Error</AlertTitle>
                                    <AlertDescription>
                                        {result.error}
                                    </AlertDescription>
                                </Alert>
                            ) : (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Results for <span className="text-primary">{result.domain}</span></CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 text-lg">
                                        {result.creationDate && (
                                            <div className="flex items-center gap-4">
                                                <CalendarDays className="h-8 w-8 text-muted-foreground" />
                                                <div>
                                                    <p className="font-bold">Creation Date</p>
                                                    <p className="text-muted-foreground">{new Date(result.creationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                                </div>
                                            </div>
                                        )}
                                         {result.age && (
                                            <div className="flex items-center gap-4">
                                                <History className="h-8 w-8 text-muted-foreground" />
                                                <div>
                                                    <p className="font-bold">Domain Age</p>
                                                    <p className="text-muted-foreground">{result.age}</p>
                                                </div>
                                            </div>
                                        )}
                                        {result.error && (
                                             <Alert variant="destructive">
                                                <ServerCrash className="h-4 w-4" />
                                                <AlertTitle>Note</AlertTitle>
                                                <AlertDescription>
                                                    {result.error}
                                                </AlertDescription>
                                            </Alert>
                                        )}
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
