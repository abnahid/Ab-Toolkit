
"use client";

import React, { useState, useTransition } from "react";
import { generateKeywordClusters } from "@/ai/flows/generate-keyword-clusters";
import type { GenerateKeywordClustersOutput } from "@/ai/flows/generate-keyword-clusters";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Wand2, Copy, Group } from "lucide-react";

export default function KeywordClusterGeneratorPage() {
  const [keywords, setKeywords] = useState("");
  const [generatedResult, setGeneratedResult] = useState<GenerateKeywordClustersOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!keywords.trim()) {
      toast({
        variant: "destructive",
        title: "No Keywords Provided",
        description: "Please paste a list of keywords to cluster.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedResult(null);
      try {
        const result = await generateKeywordClusters({ keywords });
        setGeneratedResult(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Clusters",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (keywordsToCopy: string[], clusterName: string) => {
    navigator.clipboard.writeText(keywordsToCopy.join('\n')).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `Keywords from "${clusterName}" have been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy keywords.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3">
        
        <Card className="shadow-lg lg:col-span-1">
          <CardHeader>
            <CardTitle>AI Keyword Cluster Generator</CardTitle>
            <CardDescription>
              Paste a list of keywords (one per line or comma-separated) to group them into thematic clusters.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="keywords-input">Your Keyword List</Label>
                <Textarea
                    id="keywords-input"
                    placeholder="e.g., best running shoes, what are running shoes, running shoes for flat feet, buy running shoes online..."
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    disabled={isGenerating}
                    rows={15}
                />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
              {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
              Generate Clusters
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2">
            {isGenerating && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Clustering keywords...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is analyzing relationships. This may take a moment.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedResult && (
                 <Card className="shadow-lg h-full min-h-[500px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Group className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your keyword clusters will appear here</h3>
                        <p className="text-muted-foreground">Paste your keyword list on the left and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedResult && (
                <div className="space-y-6 animate-in fade-in-50">
                    {Object.entries(generatedResult.clusters).map(([clusterName, clusterKeywords]) => (
                        <Card key={clusterName}>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>{clusterName}</CardTitle>
                                <Button variant="ghost" size="icon" onClick={() => handleCopy(clusterKeywords, clusterName)}>
                                    <Copy/>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {clusterKeywords.map((kw, index) => (
                                        <div key={index} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm">
                                            {kw}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
