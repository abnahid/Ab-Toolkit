"use client";

import React from "react";
import useLocalStorage from "@/hooks/use-local-storage";
import type { Recipe } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share2, Trash2, UtensilsCrossed } from "lucide-react";
import Link from "next/link";

export default function SavedRecipesPage() {
  const [savedRecipes, setSavedRecipes] = useLocalStorage<Recipe[]>("saved-recipes", []);
  const { toast } = useToast();

  const handleRemoveRecipe = (recipeName: string) => {
    setSavedRecipes(savedRecipes.filter((r) => r.recipeName !== recipeName));
    toast({
      title: "Recipe Removed",
      description: `"${recipeName}" has been removed from your saved list.`,
    });
  };

  const handleShareRecipe = (recipe: Recipe) => {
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

  if (savedRecipes.length === 0) {
    return (
      <div className="container mx-auto p-4 md:p-8 text-center">
        <UtensilsCrossed className="mx-auto h-16 w-16 text-muted-foreground/50" />
        <h1 className="mt-4 text-2xl font-semibold">No Saved Recipes</h1>
        <p className="mt-2 text-muted-foreground">You haven't saved any recipes yet.</p>
        <Button asChild className="mt-4">
          <Link href="/">Find a Recipe</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Your Saved Recipes</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {savedRecipes.map((recipe) => (
          <Card key={recipe.recipeName} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-primary font-headline">{recipe.recipeName}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>
                {recipe.ingredients.split('\n').slice(0, 4).join(', ')}...
              </CardDescription>
            </CardContent>
            <CardFooter className="gap-2">
              <Button onClick={() => handleShareRecipe(recipe)} variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
              <Button onClick={() => handleRemoveRecipe(recipe.recipeName)} variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" /> Remove
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
