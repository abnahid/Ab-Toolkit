'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function RecipeDisplay() {
  const searchParams = useSearchParams();
  const recipeName = searchParams.get('name');
  const ingredients = searchParams.get('ingredients');
  const instructions = searchParams.get('instructions');

  if (!recipeName || !ingredients || !instructions) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Recipe not found</h1>
        <p className="text-muted-foreground">The link might be incomplete or broken.</p>
        <Button asChild className="mt-4">
            <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">{recipeName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-2 font-headline">Ingredients</h3>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            {ingredients.split('\n').map((item, index) => item.trim() && <li key={index} className="capitalize">{item.trim().replace(/^- /, '')}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2 font-headline">Instructions</h3>
          <div className="prose prose-green dark:prose-invert max-w-none text-muted-foreground space-y-2">
            {instructions.split('\n').map((step, index) => step.trim() && <p key={index}>{step.trim().replace(/^\d+\.\s*/, '')}</p>)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function RecipeSkeleton() {
    return (
        <div className="text-center">
            <p className="text-lg text-muted-foreground">Loading your delicious recipe...</p>
        </div>
    )
}

export default function SharedRecipePage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <Suspense fallback={<RecipeSkeleton />}>
        <RecipeDisplay />
      </Suspense>
    </div>
  );
}
