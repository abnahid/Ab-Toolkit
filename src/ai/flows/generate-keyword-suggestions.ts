'use server';

/**
 * @fileOverview Generates categorized keyword suggestions for a given topic.
 *
 * This flow takes a topic and generates various types of keywords: long-tail,
 * question-based, related, and commercial.
 *
 * - generateKeywordSuggestions - The main function to generate keywords.
 * - GenerateKeywordSuggestionsInput - The input type for the flow.
 * - GenerateKeywordSuggestionsOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateKeywordSuggestionsInputSchema = z.object({
  topic: z.string().describe('The core topic or primary keyword to generate suggestions for.'),
});
export type GenerateKeywordSuggestionsInput = z.infer<typeof GenerateKeywordSuggestionsInputSchema>;

const GenerateKeywordSuggestionsOutputSchema = z.object({
  longTailKeywords: z.array(z.string()).describe('A list of specific, multi-word long-tail keywords.'),
  questionKeywords: z.array(z.string()).describe('A list of keywords phrased as questions (e.g., "how to...", "what is...").'),
  relatedKeywords: z.array(z.string()).describe('A list of semantically related keywords and topics.'),
  commercialKeywords: z.array(z.string()).describe('A list of keywords with commercial or transactional intent (e.g., "buy", "best", "review").'),
});
export type GenerateKeywordSuggestionsOutput = z.infer<typeof GenerateKeywordSuggestionsOutputSchema>;


export async function generateKeywordSuggestions(input: GenerateKeywordSuggestionsInput): Promise<GenerateKeywordSuggestionsOutput> {
  return generateKeywordSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateKeywordSuggestionsPrompt',
  input: {schema: GenerateKeywordSuggestionsInputSchema},
  output: {schema: GenerateKeywordSuggestionsOutputSchema},
  prompt: `You are a world-class SEO strategist specializing in keyword research. Your task is to generate a comprehensive list of keyword suggestions for the given topic.

  **Topic:**
  {{{topic}}}

  **Instructions:**
  1.  **Analyze the Topic:** Deeply understand the user's intent behind the topic.
  2.  **Generate Keywords:** Create a diverse set of keyword suggestions and categorize them as follows:
      *   **longTailKeywords:** Generate at least 10 specific, multi-word phrases that are highly relevant to the topic.
      *   **questionKeywords:** Generate at least 10 keywords that are phrased as questions (who, what, when, where, why, how).
      *   **relatedKeywords:** Generate at least 10 keywords that are semantically related to the main topic but might not contain the exact phrase.
      *   **commercialKeywords:** Generate at least 10 keywords that indicate a user's intent to buy a product or service. Include modifiers like "best", "review", "for sale", "pricing", etc.
  3.  **Format the Output:** Ensure the output is a valid JSON object matching the defined schema, with each category containing a list of unique keyword strings. Do not include duplicates.
  `,
});


const generateKeywordSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateKeywordSuggestionsFlow',
    inputSchema: GenerateKeywordSuggestionsInputSchema,
    outputSchema: GenerateKeywordSuggestionsOutputSchema,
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
