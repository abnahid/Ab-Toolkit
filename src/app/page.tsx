"use client";

import React, { useState, useRef, useTransition } from "react";
import { generateRecipe } from "@/ai/flows/generate-recipe";
import { suggestAdditionalIngredients } from "@/ai/flows/optimize-recipe";
import type { Recipe } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoaderCircle, PlusCircle, Trash2, Lightbulb, Save, Share2 } from "lucide-react";
import useLocalStorage from "@/hooks/use-local-storage";

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  const [isGenerating, startGenerating] = useTransition();
  const [isSuggesting, startSuggesting] = useTransition();

  const [savedRecipes, setSavedRecipes] = useLocalStorage<Recipe[]>("saved-recipes", []);
  
  const ingredientInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    const newIngredient = ingredientInputRef.current?.value.trim().toLowerCase();
    if (newIngredient && !ingredients.includes(newIngredient)) {
      setIngredients([...ingredients, newIngredient]);
      if (ingredientInputRef.current) {
        ingredientInputRef.current.value = "";
      }
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter((i) => i !== ingredientToRemove));
  };
  
  const handleAddSuggestion = (suggestion: string) => {
    if (!ingredients.includes(suggestion)) {
      setIngredients([...ingredients, suggestion]);
    }
    setSuggestions(suggestions.filter(s => s !== suggestion));
  };

  const handleGenerateRecipe = async () => {
    if (ingredients.length === 0) {
      toast({
        variant: "destructive",
        title: "No ingredients",
        description: "Please add some ingredients first.",
      });
      return;
    }
    startGenerating(async () => {
      setRecipe(null);
      setSuggestions([]);
      try {
        const result = await generateRecipe({ ingredients: ingredients.join(", ") });
        setRecipe(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error generating recipe",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleSuggestIngredients = async () => {
    if (ingredients.length === 0) {
      toast({
        variant: "destructive",
        title: "No ingredients",
        description: "Add ingredients to get suggestions for more recipes.",
      });
      return;
    }
    startSuggesting(async () => {
      try {
        const result = await suggestAdditionalIngredients({ ingredients });
        setSuggestions(result.suggestedIngredients.filter(s => !ingredients.includes(s.toLowerCase())));
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error getting suggestions",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleSaveRecipe = () => {
    if (!recipe) return;
    if(savedRecipes.some(r => r.recipeName === recipe.recipeName)) {
      toast({
        title: "Already Saved",
        description: "This recipe is already in your saved list.",
      });
      return;
    }
    setSavedRecipes([...savedRecipes, recipe]);
    toast({
      title: "Recipe Saved!",
      description: `"${recipe.recipeName}" has been added to your saved recipes.`,
    });
  };

  const handleShareRecipe = () => {
    if (!recipe) return;
    const url = new URL(window.location.origin);
    url.pathname = '/recipe';
    url.searchParams.set('name', recipe.recipeName);
    url.searchParams.set('ingredients', recipe.ingredients);
    url.searchParams.set('instructions', recipe.instructions);
    
    navigator.clipboard.writeText(url.toString()).then(() => {
      toast({
        title: "Link Copied!",
        description: "Recipe link copied to clipboard.",
      });
    }, (err) => {
      console.error('Could not copy text: ', err);
      toast({
        variant: 'destructive',
        title: "Error",
        description: "Could not copy link.",
      });
    });
  };

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-4xl">
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Your Ingredients</CardTitle>
          <CardDescription>What&apos;s in your fridge? Add your ingredients below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddIngredient} className="flex gap-2 mb-4">
            <Input ref={ingredientInputRef} placeholder="e.g., chicken, tomatoes, cheese" />
            <Button type="submit" variant="outline"><PlusCircle className="mr-2" /> Add</Button>
          </form>
          <div className="flex flex-wrap gap-2 min-h-[2.5rem]">
            {ingredients.map((ingredient) => (
              <Badge key={ingredient} variant="secondary" className="text-base py-1 px-3 capitalize">
                {ingredient}
                <button onClick={() => handleRemoveIngredient(ingredient)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                  <Trash2 className="h-3 w-3" />
                  <span className="sr-only">Remove {ingredient}</span>
                </button>
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex-wrap gap-2">
            <Button onClick={handleGenerateRecipe} disabled={isGenerating}>
                {isGenerating ? <LoaderCircle className="animate-spin mr-2" /> : <ChefHatIcon className="mr-2" />}
                Generate Recipe
            </Button>
            <Button onClick={handleSuggestIngredients} disabled={isSuggesting} variant="ghost">
                {isSuggesting ? <LoaderCircle className="animate-spin mr-2" /> : <Lightbulb className="mr-2" />}
                Suggest Ingredients
            </Button>
        </CardFooter>
      </Card>
      
      {(isGenerating || isSuggesting) && (
        <div className="flex justify-center items-center my-8">
            <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-lg text-muted-foreground">
                {isGenerating ? "Crafting your recipe..." : "Thinking of suggestions..."}
            </p>
        </div>
      )}

      {suggestions.length > 0 && !isSuggesting && (
        <Card className="mb-8 animate-in fade-in-50">
          <CardHeader>
            <CardTitle>Ingredient Suggestions</CardTitle>
            <CardDescription>Add one or more of these to unlock new recipe possibilities.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <Button key={suggestion} variant="outline" size="sm" onClick={() => handleAddSuggestion(suggestion)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                <span className="capitalize">{suggestion}</span>
              </Button>
            ))}
          </CardContent>
        </Card>
      )}

      {recipe && !isGenerating && (
        <Card className="animate-in fade-in-50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary">{recipe.recipeName}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2 font-headline">Ingredients</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {recipe.ingredients.split('\n').map((item, index) => item.trim() && <li key={index} className="capitalize">{item.trim().replace(/^- /, '')}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 font-headline">Instructions</h3>
              <div className="prose prose-green dark:prose-invert max-w-none text-muted-foreground space-y-2">
                {recipe.instructions.split('\n').map((step, index) => step.trim() && <p key={index}>{step.trim().replace(/^\d+\.\s*/, '')}</p>)}
              </div>
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button onClick={handleSaveRecipe}>
              <Save className="mr-2" /> Save
            </Button>
            <Button onClick={handleShareRecipe} variant="outline">
              <Share2 className="mr-2" /> Share
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}

function ChefHatIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 21.28a2.5 2.5 0 0 1-2.5-2.5v-3.78a2.5 2.5 0 0 1 2.5-2.5h0a2.5 2.5 0 0 1 2.5 2.5v3.78a2.5 2.5 0 0 1-2.5 2.5Z" />
      <path d="M10 12.5a2.5 2.5 0 0 0-2.5-2.5v0a2.5 2.5 0 0 0 2.5-2.5h7.5a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-2.5 2.5Z" />
      <path d="M6.5 12.5a2.5 2.5 0 0 1 2.5-2.5v0a2.5 2.5 0 0 1-2.5-2.5V6a2.5 2.5 0 0 1 2.5-2.5h0a2.5 2.5 0 0 1 2.5 2.5Z" />
      <path d="M17.5 7.5a2.5 2.5 0 0 0 2.5-2.5v0a2.5 2.5 0 0 0-2.5-2.5h-1.25" />
    </svg>
  );
}
