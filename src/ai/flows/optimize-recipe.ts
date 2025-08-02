'use server';

/**
 * @fileOverview This file implements the Genkit flow for suggesting additional ingredients to optimize recipe generation.
 *
 * - suggestAdditionalIngredients - A function that suggests minimal ingredient additions.
 * - SuggestIngredientsInput - The input type for the suggestAdditionalIngredients function.
 * - SuggestIngredientsOutput - The return type for the suggestAdditionalIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIngredientsInputSchema = z.object({
  ingredients: z.array(z.string()).describe('List of ingredients currently in the fridge.'),
});
export type SuggestIngredientsInput = z.infer<typeof SuggestIngredientsInputSchema>;

const SuggestIngredientsOutputSchema = z.object({
  suggestedIngredients: z.array(z.string()).describe('List of suggested additional ingredients.'),
});
export type SuggestIngredientsOutput = z.infer<typeof SuggestIngredientsOutputSchema>;

export async function suggestAdditionalIngredients(input: SuggestIngredientsInput): Promise<SuggestIngredientsOutput> {
  return suggestAdditionalIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAdditionalIngredientsPrompt',
  input: {schema: SuggestIngredientsInputSchema},
  output: {schema: SuggestIngredientsOutputSchema},
  prompt: `Given the following ingredients in the fridge:\n\n{{#each ingredients}}- {{{this}}}\n{{/each}}\n\nSuggest a minimal list of additional ingredients that would significantly expand the range of possible recipes. Suggest only common ingredients easily found in a grocery store. Do not suggest more than 5 ingredients.`,
});

const suggestAdditionalIngredientsFlow = ai.defineFlow(
  {
    name: 'suggestAdditionalIngredientsFlow',
    inputSchema: SuggestIngredientsInputSchema,
    outputSchema: SuggestIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
