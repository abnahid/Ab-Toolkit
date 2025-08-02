'use server';
/**
 * @fileOverview A flow to suggest the best canonical URL from a list of similar pages.
 *
 * This flow takes a list of URLs, fetches their HTML content, and uses an AI
 * prompt to determine which one should be the canonical source.
 *
 * - generateCanonicalUrlSuggestion - The main function to run the suggestion.
 * - CanonicalUrlSuggestionInput - The input type for the flow.
 * - CanonicalUrlSuggestionOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import fetch from 'node-fetch';

export const CanonicalUrlSuggestionInputSchema = z.object({
  urls: z.array(z.string().url()).describe('A list of similar or duplicate URLs to be evaluated.'),
});
export type CanonicalUrlSuggestionInput = z.infer<typeof CanonicalUrlSuggestionInputSchema>;

export const CanonicalUrlSuggestionOutputSchema = z.object({
  suggestedCanonicalUrl: z.string().url().describe('The AI-recommended canonical URL from the provided list.'),
  justification: z.string().describe('The reasoning behind why this URL was chosen as the canonical.'),
  error: z.string().optional().describe('Any error message if the process failed.'),
});
export type CanonicalUrlSuggestionOutput = z.infer<typeof CanonicalUrlSuggestionOutputSchema>;


const getPageContent = ai.defineTool(
    {
        name: 'getPageContent',
        description: 'Fetches the main textual content of a given URL.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: z.object({
            url: z.string().url(),
            content: z.string().optional(),
            error: z.string().optional(),
        }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'ABToolKit-Canonical-Checker/1.0' } });
            if (!response.ok) {
                return { url, error: `Failed to fetch page with status: ${response.status} ${response.statusText}` };
            }
            const html = await response.text();
            // A simple way to get "main" content is to strip tags, but for the prompt, raw HTML is better.
            // We'll pass the full HTML and let the AI parse it.
            return { url, content: html };
        } catch (e: any) {
            return { url, error: `Failed to fetch page: ${e.message}` };
        }
    }
);


const prompt = ai.definePrompt({
    name: 'canonicalUrlPrompt',
    input: { schema: z.object({ pages: z.array(z.object({ url: z.string().url(), content: z.string() })) }) },
    output: { schema: z.object({
        suggestedCanonicalUrl: z.string().url(),
        justification: z.string(),
    }) },
    prompt: `You are a world-class technical SEO expert. Your task is to determine the best canonical URL from a list of pages with similar or duplicate content.

    **Instructions:**
    1.  Analyze the HTML content provided for each of the following pages.
    2.  Compare the pages based on factors like:
        -   Content completeness and quality.
        -   The presence of key information.
        -   Better-structured HTML (e.g., proper use of headings).
        -   URL structure (shorter, more readable URLs are often preferred).
    3.  Select the single best URL from the list that should be the canonical version. This is the page that you would want search engines to index.
    4.  Provide a clear and concise justification for your choice, explaining the factors that led to your decision.
    5.  Format the output as a valid JSON object.

    **Pages to Analyze:**
    {{#each pages}}
    - URL: {{{this.url}}}
      \`\`\`html
      {{{this.content}}}
      \`\`\`
    {{/each}}
    `,
});


export async function generateCanonicalUrlSuggestion(input: CanonicalUrlSuggestionInput): Promise<CanonicalUrlSuggestionOutput> {
  return generateCanonicalUrlSuggestionFlow(input);
}


const generateCanonicalUrlSuggestionFlow = ai.defineFlow(
  {
    name: 'generateCanonicalUrlSuggestionFlow',
    inputSchema: CanonicalUrlSuggestionInputSchema,
    outputSchema: CanonicalUrlSuggestionOutputSchema,
  },
  async ({ urls }) => {
    // 1. Fetch content for all URLs in parallel.
    const pageContentPromises = urls.map(url => getPageContent({ url }));
    const pageResults = await Promise.all(pageContentPromises);

    const successfulPages = [];
    for (const result of pageResults) {
        if (result.error || !result.content) {
            return {
                suggestedCanonicalUrl: '',
                justification: '',
                error: `Failed to fetch content for ${result.url}: ${result.error || 'No content found.'}`
            }
        }
        successfulPages.push({ url: result.url, content: result.content });
    }

    if (successfulPages.length < 2) {
         return {
            suggestedCanonicalUrl: '',
            justification: '',
            error: 'Please provide at least two valid and accessible URLs to compare.'
        }
    }

    // 2. Pass the content to the LLM to get the suggestion.
    const { output } = await prompt({ pages: successfulPages });
    
    if (!output) {
        return {
            suggestedCanonicalUrl: '',
            justification: '',
            error: "The AI failed to analyze the pages and provide a suggestion.",
        };
    }

    return { ...output, suggestedCanonicalUrl: output.suggestedCanonicalUrl };
  }
);
