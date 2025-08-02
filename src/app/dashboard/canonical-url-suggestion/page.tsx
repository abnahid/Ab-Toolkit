"use client";

import React, { useState, useTransition } from "react";
import { generateCanonicalUrlSuggestion } from "@/ai/flows/generate-canonical-url-suggestion";
import type { CanonicalUrlSuggestionOutput } from "@/ai/flows/generate-canonical-url-suggestion";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, PlusCircle, Trash2, Link, FileText, ServerCrash } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CanonicalUrlSuggestionPage() {
  const [urls, setUrls] = useState<string[]>(['', '']);
  const [generatedResult, setGeneratedResult] = useState<CanonicalUrlSuggestionOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleUrlChange = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const addUrlInput = () => {
    setUrls([...urls, '']);
  };

  const removeUrlInput = (index: number) => {
    if (urls.length <= 2) {
      toast({
        variant: "destructive",
        title: "Cannot Remove URL",
        description: "You must provide at least two URLs to compare.",
      });
      return;
    }
    const newUrls = urls.filter((_, i) => i !== index);
    setUrls(newUrls);
  };

  const handleSuggest = () => {
    const validUrls = urls.filter(url => url.trim() !== '');
    if (validUrls.length < 2) {
      toast({ variant: "destructive", title: "Not Enough URLs", description: "Please provide at least two URLs to compare." });
      return;
    }

    // Validate URLs
    for (const url of validUrls) {
        try {
            let urlToTest = url;
            if (!urlToTest.startsWith('http://') && !urlToTest.startsWith('https://')) {
                urlToTest = `https://${urlToTest}`;
            }
            new URL(urlToTest);
        } catch (e) {
            toast({ variant: "destructive", title: "Invalid URL", description: `The URL "${url}" is not valid. Please correct it.` });
            return;
        }
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateCanonicalUrlSuggestion({ urls: validUrls });
        setGeneratedResult(result);
        if (result.error) {
            toast({ variant: "destructive", title: "Suggestion Error", description: result.error });
        }
      } catch (error: any) {
        console.error(error);
        toast({ variant: "destructive", title: "Error", description: "Something went wrong. Please try again." });
      }
    });
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI Canonical URL Suggestion</CardTitle>
            <CardDescription>
              Enter a list of similar or duplicate URLs, and AI will suggest which one should be the canonical version.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>URLs to Compare</Label>
              {urls.map((url, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    type="url"
                    placeholder="https://example.com/page-a"
                    value={url}
                    onChange={(e) => handleUrlChange(index, e.target.value)}
                    disabled={isGenerating}
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeUrlInput(index)} disabled={isGenerating}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" onClick={addUrlInput} className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Another URL
            </Button>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSuggest} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Suggest Canonical
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
          {isGenerating && (
            <Card className="shadow-lg h-full min-h-[400px]">
              <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground font-medium">Fetching and analyzing pages...</p>
                <p className="text-sm text-center text-muted-foreground">This may take a moment.</p>
              </CardContent>
            </Card>
          )}

          {!isGenerating && !generatedResult && (
            <Card className="shadow-lg h-full min-h-[400px]">
              <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                <Link className="h-12 w-12 text-muted-foreground/50" />
                <h3 className="text-xl font-medium">Your canonical suggestion will appear here</h3>
                <p className="text-muted-foreground">Add some URLs and click "Suggest" to start.</p>
              </CardContent>
            </Card>
          )}
          
          {generatedResult && (
            <div className="animate-in fade-in-50 space-y-6">
              {generatedResult.error && !generatedResult.suggestedCanonicalUrl ? (
                <Alert variant="destructive">
                    <ServerCrash className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{generatedResult.error}</AlertDescription>
                </Alert>
              ) : (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Link /> Suggested Canonical URL</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-lg font-semibold text-primary break-all">{generatedResult.suggestedCanonicalUrl}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Add this tag to the `<head>` section of all duplicate pages:
                      </p>
                      <pre className="mt-2 bg-secondary p-2 rounded-md text-secondary-foreground overflow-x-auto text-xs">
                        <code>{`<link rel="canonical" href="${generatedResult.suggestedCanonicalUrl}" />`}</code>
                      </pre>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                       <CardTitle className="flex items-center gap-2"><FileText /> Justification</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{generatedResult.justification}</p>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
