'use server';

/**
 * @fileOverview Generates LSI (Latent Semantic Indexing) keywords.
 *
 * This flow takes a core topic and generates a list of semantically related
 * keywords that help search engines understand the context of the content.
 *
 ' * - generateLsiKeywords - The main function to generate LSI keywords.
 * - GenerateLsiKeywordsInput - The input type for the flow.
 * - GenerateLsiKeywordsOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateLsiKeywordsInputSchema = z.object({
  topic: z.string().describe('The core topic or keyword to find LSI keywords for.'),
});
export type GenerateLsiKeywordsInput = z.infer<typeof GenerateLsiKeywordsInputSchema>;

const GenerateLsiKeywordsOutputSchema = z.object({
  lsiKeywords: z.array(z.string()).describe('A list of Latent Semantic Indexing (LSI) keywords.'),
});
export type GenerateLsiKeywordsOutput = z.infer<typeof GenerateLsiKeywordsOutputSchema>;


export async function generateLsiKeywords(input: GenerateLsiKeywordsInput): Promise<GenerateLsiKeywordsOutput> {
  return generateLsiKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLsiKeywordsPrompt',
  input: {schema: GenerateLsiKeywordsInputSchema},
  output: {schema: GenerateLsiKeywordsOutputSchema},
  prompt: `You are an SEO expert specializing in content strategy and Latent Semantic Indexing (LSI). Your task is to generate a list of LSI keywords for a given topic.

  LSI keywords are not just synonyms; they are terms and phrases that are semantically and contextually related to the main topic. For example, for the topic "apple," LSI keywords might include "iPhone," "pie," "tree," "cider," "Mac," and "healthy."

  **Topic:**
  {{{topic}}}

  **Instructions:**
  1.  Deeply analyze the provided topic to understand its various contexts and sub-topics.
  2.  Generate a list of at least 20 high-quality LSI keywords.
  3.  These keywords should help a writer create more comprehensive and contextually rich content that a search engine will better understand.
  4.  The list should be diverse, covering different angles of the topic.
  5.  Format the output as a valid JSON object with a single key "lsiKeywords" containing an array of the generated keyword strings.
  `,
});


const generateLsiKeywordsFlow = ai.defineFlow(
  {
    name: 'generateLsiKeywordsFlow',
    inputSchema: GenerateLsiKeywordsInputSchema,
    outputSchema: GenerateLsiKeywordsOutputSchema,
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
