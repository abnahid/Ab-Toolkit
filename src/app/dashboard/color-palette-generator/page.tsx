
"use client";

import React, { useState, useTransition } from "react";
import { generateColorPalette } from "@/ai/flows/generate-color-palette";
import type { GenerateColorPaletteOutput } from "@/ai/flows/generate-color-palette";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Palette, Wand2, Copy } from "lucide-react";

export default function ColorPaletteGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [generatedPalette, setGeneratedPalette] = useState<GenerateColorPaletteOutput | null>(null);

  const [isGenerating, startGenerating] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt) {
      toast({
        variant: "destructive",
        title: "Missing Prompt",
        description: "Please enter a prompt to generate a color palette.",
      });
      return;
    }

    startGenerating(async () => {
      setGeneratedPalette(null);
      try {
        const result = await generateColorPalette({ prompt });
        setGeneratedPalette(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error Generating Palette",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      toast({
        title: "Copied to Clipboard",
        description: `${hex} has been copied.`
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: `Could not copy color code.`
      })
    })
  }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI Color Palette Generator</CardTitle>
            <CardDescription>
              Describe the mood, theme, or look you're going for, and let AI generate a beautiful color palette for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="prompt-input">Your Prompt</Label>
                <div className="flex items-center gap-2">
                    <Input
                        id="prompt-input"
                        placeholder="e.g., 'A calming palette for a yoga website'"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isGenerating}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleGenerate();
                        }}
                    />
                    <Button onClick={handleGenerate} disabled={isGenerating}>
                      {isGenerating ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                      Generate
                    </Button>
                </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8">
            {isGenerating && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8">
                        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-lg text-muted-foreground font-medium">Mixing the perfect colors...</p>
                        <p className="text-sm text-center text-muted-foreground">The AI is being artistic. Please wait.</p>
                    </CardContent>
                 </Card>
            )}

            {!isGenerating && !generatedPalette && (
                 <Card className="shadow-lg min-h-[300px]">
                    <CardContent className="flex flex-col justify-center items-center h-full gap-4 p-8 text-center">
                        <Palette className="h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-xl font-medium">Your color palette will appear here</h3>
                        <p className="text-muted-foreground">Enter a prompt above and click "Generate" to start.</p>
                    </CardContent>
                 </Card>
            )}
            
            {generatedPalette && (
                <div className="animate-in fade-in-50">
                   <Card className="overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                        {generatedPalette.colors.map((color, index) => (
                           <div key={index} className="flex-1 group relative" style={{ backgroundColor: color.hex }}>
                                <div className="h-48 md:h-64 flex items-end p-4">
                                     <div className="bg-black/50 backdrop-blur-sm p-2 rounded-md w-full">
                                        <p className="font-bold text-white">{color.name}</p>
                                        <p className="font-mono text-sm text-gray-200">{color.hex}</p>
                                     </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-white hover:text-white hover:bg-white/20"
                                    onClick={() => handleCopy(color.hex)}
                                >
                                    <Copy />
                                </Button>
                           </div>
                        ))}
                    </div>
                   </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
