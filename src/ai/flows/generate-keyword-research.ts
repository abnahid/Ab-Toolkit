'use server';

/**
 * @fileOverview Performs AI-driven keyword research and analysis.
 *
 * This flow takes a keyword and provides an estimated difficulty score,
 * an analysis of the searcher's intent, and categorized keyword suggestions.
 *
 * - generateKeywordResearch - The main function to perform keyword analysis.
 * - GenerateKeywordResearchInput - The input type for the flow.
 * - GenerateKeywordResearchOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateKeywordResearchInputSchema = z.object({
  keyword: z.string().describe('The keyword to research and analyze.'),
});
export type GenerateKeywordResearchInput = z.infer<typeof GenerateKeywordResearchInputSchema>;

const GenerateKeywordResearchOutputSchema = z.object({
    estimatedDifficulty: z.object({
        score: z.number().min(0).max(100).describe('An estimated SEO difficulty score from 0 to 100.'),
        explanation: z.string().describe('A detailed explanation of why the keyword has this difficulty score, considering factors like competition, domain authority of top results, and content quality required.'),
    }),
    searchIntent: z.object({
        intent: z.enum(['Informational', 'Navigational', 'Transactional', 'Commercial Investigation', 'Mixed']).describe('The primary search intent behind the keyword.'),
        explanation: z.string().describe('An explanation of the search intent and what users are likely looking for.'),
    }),
    suggestions: z.object({
        relatedKeywords: z.array(z.string()).describe('A list of semantically related keywords.'),
        longTailKeywords: z.array(z.string()).describe('A list of more specific, long-tail keyword variations.'),
        questionKeywords: z.array(z.string()).describe('A list of keywords phrased as questions.'),
    }),
});
export type GenerateKeywordResearchOutput = z.infer<typeof GenerateKeywordResearchOutputSchema>;


export async function generateKeywordResearch(input: GenerateKeywordResearchInput): Promise<GenerateKeywordResearchOutput> {
  return generateKeywordResearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateKeywordResearchPrompt',
  input: {schema: GenerateKeywordResearchInputSchema},
  output: {schema: GenerateKeywordResearchOutputSchema},
  prompt: `You are an expert SEO analyst with deep knowledge of keyword research and search intent. Your task is to provide a comprehensive analysis of the given keyword.

  **Keyword to Analyze:**
  {{{keyword}}}

  **Instructions:**
  1.  **Estimated Difficulty (0-100):**
      *   Analyze the likely competition for this keyword. Consider the authority of websites that would typically rank (e.g., major brands, high-authority blogs, government sites).
      *   Estimate a difficulty score from 0-100, where 0 is very easy and 100 is extremely difficult to rank for.
      *   Provide a detailed explanation for your score. Mention the types of content and domains you expect to see on the first page of search results.

  2.  **Search Intent:**
      *   Determine the primary search intent. Is it Informational (user wants to know something), Navigational (user wants to go to a specific site), Transactional (user wants to buy something), or Commercial Investigation (user is comparing products/services before buying)? If it's a mix, choose 'Mixed'.
      *   Explain your reasoning for the chosen intent. What is the user's ultimate goal?

  3.  **Keyword Suggestions:**
      *   Generate a list of at least 5 **related keywords**.
      *   Generate a list of at least 5 **long-tail keywords** that are more specific.
      *   Generate a list of at least 5 **question-based keywords** that a user might ask.

  **Format the Output:** Ensure the output is a valid JSON object matching the defined schema.
  `,
});


const generateKeywordResearchFlow = ai.defineFlow(
  {
    name: 'generateKeywordResearchFlow',
    inputSchema: GenerateKeywordResearchInputSchema,
    outputSchema: GenerateKeywordResearchOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: prompt.template,
      input,
      model: googleAI.model('gemini-1.5-flash'),
      output: {
        schema: prompt.output.schema,
      },
    });
    return output!;
  }
);
