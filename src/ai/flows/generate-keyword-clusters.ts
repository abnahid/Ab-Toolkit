'use server';

/**
 * @fileOverview Groups a list of keywords into thematic clusters.
 *
 * This flow takes a list of keywords and uses an AI model to group them
 * into semantically related clusters based on user intent and topic.
 *
 * - generateKeywordClusters - The main function to run the clustering.
 * - GenerateKeywordClustersInput - The input type for the flow.
 * - GenerateKeywordClustersOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateKeywordClustersInputSchema = z.object({
  keywords: z.string().describe('A string containing a list of keywords to cluster, typically separated by newlines or commas.'),
});
export type GenerateKeywordClustersInput = z.infer<typeof GenerateKeywordClustersInputSchema>;

const GenerateKeywordClustersOutputSchema = z.object({
  clusters: z.record(z.array(z.string())).describe('An object where each key is a cluster name and the value is an array of keywords belonging to that cluster.'),
});
export type GenerateKeywordClustersOutput = z.infer<typeof GenerateKeywordClustersOutputSchema>;


export async function generateKeywordClusters(input: GenerateKeywordClustersInput): Promise<GenerateKeywordClustersOutput> {
  return generateKeywordClustersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateKeywordClustersPrompt',
  input: {schema: GenerateKeywordClustersInputSchema},
  output: {schema: GenerateKeywordClustersOutputSchema},
  prompt: `You are an expert SEO strategist specializing in keyword clustering. Your task is to group the provided list of keywords into thematic clusters based on semantic relevance and user search intent.

  **Keywords List:**
  {{{keywords}}}

  **Instructions:**
  1.  Analyze the provided list of keywords.
  2.  Identify the main themes or topics within the list. These will become your cluster names.
  3.  Group the keywords into the identified clusters. Each keyword should belong to only one cluster.
  4.  The cluster name should be a short, descriptive title that represents the main topic of the keywords within it (e.g., "Informational Queries", "Commercial Intent", "Local SEO").
  5.  Format the output as a single JSON object with a key "clusters". The value of "clusters" should be another object where each key is a cluster name, and its value is an array of the keywords in that cluster.
  `,
});


const generateKeywordClustersFlow = ai.defineFlow(
  {
    name: 'generateKeywordClustersFlow',
    inputSchema: GenerateKeywordClustersInputSchema,
    outputSchema: GenerateKeywordClustersOutputSchema,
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
