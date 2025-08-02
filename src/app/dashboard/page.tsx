"use client";

import React, { useState, useTransition } from "react";
import { generateBlog } from "@/ai/flows/generate-blog";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { LoaderCircle, FileText } from "lucide-react";

export default function DashboardPage() {
  const [title, setTitle] = useState("");
  const [keywords, setKeywords] = useState("");
  const [blogContent, setBlogContent] = useState("");

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerateBlog = () => {
    if (!title || !keywords) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please provide both a title and keywords.",
      });
      return;
    }

    startGenerating(async () => {
      setBlogContent("");
      try {
        const result = await generateBlog({ title, keywords });
        setBlogContent(result.blogContent);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error generating blog",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Dashboard</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Generate a Blog Post</CardTitle>
            <CardDescription>
              Provide a title and keywords to generate a full, SEO-optimized blog post instantly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input
                placeholder="Blog Post Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isGenerating}
              />
            </div>
            <div className="space-y-2">
              <Input
                placeholder="Keywords (e.g., healthy eating, easy recipes)"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                disabled={isGenerating}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateBlog} disabled={isGenerating}>
              {isGenerating ? <LoaderCircle className="animate-spin mr-2" /> : <FileText className="mr-2" />}
              Generate Blog
            </Button>
          </CardFooter>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Generated Content</CardTitle>
            <CardDescription>Your SEO-optimized blog post will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            {isGenerating ? (
              <div className="flex justify-center items-center h-48">
                <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : blogContent ? (
              <div className="prose dark:prose-invert max-w-none h-96 overflow-y-auto p-4 border rounded-md">
                <pre className="whitespace-pre-wrap font-body">{blogContent}</pre>
              </div>
            ) : (
              <div className="flex justify-center items-center h-48 text-muted-foreground">
                <p>Nothing generated yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
