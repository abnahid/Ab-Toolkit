
"use client";

import React, { useState, useTransition } from 'react';
import { checkHttpsRedirect } from '@/ai/flows/check-https-redirect';
import type { CheckHttpsRedirectOutput } from '@/ai/schemas/check-https-redirect-schemas';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LoaderCircle, Shield, Wand2, ServerCrash, CheckCircle, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function HttpsRedirectCheckerPage() {
    const [domain, setDomain] = useState('');
    const [result, setResult] = useState<CheckHttpsRedirectOutput | null>(null);

    const [isChecking, startChecking] = useTransition();
    const { toast } = useToast();

    const handleCheckRedirect = async () => {
        if (!domain) {
            toast({
                variant: 'destructive',
                title: 'No Domain Provided',
                description: 'Please enter a domain name to check.',
            });
            return;
        }

        // Clean the domain before sending it
        let domainToCheck = domain.trim();
        try {
          if (domainToCheck.includes('://')) {
            domainToCheck = new URL(domainToCheck).hostname;
          }
          if (domainToCheck.startsWith('www.')) {
            domainToCheck = domainToCheck.slice(4);
          }
        } catch (e) {
            // Ignore errors and try with the raw value
        }

        startChecking(async () => {
            setResult(null);
            try {
                const response = await checkHttpsRedirect({ domain: domainToCheck });
                setResult(response);
            } catch (error: any) {
                console.error(error);
                toast({
                    variant: 'destructive',
                    title: 'Error Checking Redirect',
                    description: error.message || 'Something went wrong. Please try again.',
                });
            }
        });
    };
    
    const ResultDisplay = () => {
        if (!result) return null;
        
        let variant: "default" | "destructive" | "success" = "default";
        let icon = <AlertTriangle className="h-4 w-4" />;
        let title = "Result";

        if (result.status === 'success') {
            variant = "success";
            icon = <CheckCircle className="h-4 w-4 text-green-500" />;
            title = "Success!";
        } else if (result.status === 'failure') {
            variant = "destructive";
            icon = <AlertTriangle className="h-4 w-4" />;
            title = "Redirect Failure";
        } else { // error
             variant = "destructive";
            icon = <ServerCrash className="h-4 w-4" />;
            title = "Error";
        }

        return (
            <div className="animate-in fade-in-50">
                 <Alert variant={variant}>
                    {icon}
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription className="space-y-2">
                       <p>{result.message}</p>
                       {result.details?.statusCode && <p className="text-sm"><strong>Status Code:</strong> {result.details.statusCode}</p>}
                       {result.details?.redirectLocation && <p className="text-sm break-all"><strong>Redirects To:</strong> {result.details.redirectLocation}</p>}
                    </AlertDescription>
                </Alert>
            </div>
        )
    }

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto grid gap-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>HTTPS Redirect Checker</CardTitle>
                        <CardDescription>
                            Enter a domain to verify that it correctly redirects from HTTP to the secure HTTPS protocol. This is crucial for security and SEO.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex w-full max-w-lg items-center space-x-2">
                             <Input
                                id="domain-input"
                                placeholder="e.g., example.com"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                disabled={isChecking}
                                type="text"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleCheckRedirect();
                                }}
                            />
                             <Button onClick={handleCheckRedirect} disabled={isChecking}>
                                {isChecking ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                                Check Redirect
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <div className="min-h-[200px]">
                    {isChecking && (
                        <Card className="shadow-lg h-full">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg text-muted-foreground font-medium">Checking redirect status...</p>
                            </CardContent>
                        </Card>
                    )}

                    {!isChecking && !result && (
                        <Card className="shadow-lg h-full">
                            <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                                <Shield className="h-12 w-12 text-muted-foreground/50" />
                                <h3 className="text-xl font-medium">Redirect results will appear here</h3>
                                <p className="text-muted-foreground">Enter a domain above and click "Check" to start.</p>
                            </CardContent>
                        </Card>
                    )}
                    
                    {result && <ResultDisplay />}
                </div>

            </div>
        </div>
    );
}
