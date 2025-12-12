'use server';

/**
 * @fileOverview Generates SEO-friendly meta tags (title, description, keywords).
 *
 * This flow takes a topic or a URL and generates optimized meta tags.
 *
 * - generateMetaTags - The main function to generate the tags.
 * - GenerateMetaTagsInput - The input type for the flow.
 * - GenerateMetaTagsOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateMetaTagsInputSchema = z.object({
  topic: z.string().describe('The core topic, keyword, or URL to generate meta tags for.'),
});
export type GenerateMetaTagsInput = z.infer<typeof GenerateMetaTagsInputSchema>;

const GenerateMetaTagsOutputSchema = z.object({
  title: z.string().describe('An SEO-optimized title tag, under 60 characters.'),
  metaDescription: z.string().describe('An SEO-optimized meta description, under 160 characters.'),
  metaKeywords: z.array(z.string()).describe('A list of 5-10 relevant meta keywords.'),
});
export type GenerateMetaTagsOutput = z.infer<typeof GenerateMetaTagsOutputSchema>;


export async function generateMetaTags(input: GenerateMetaTagsInput): Promise<GenerateMetaTagsOutput> {
  return generateMetaTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMetaTagsPrompt',
  input: {schema: GenerateMetaTagsInputSchema},
  output: {schema: GenerateMetaTagsOutputSchema},
  prompt: `You are a technical SEO expert specializing in meta tag optimization. Your task is to generate a set of SEO-friendly meta tags for the given topic.

  **Topic/URL:**
  {{{topic}}}

  **Instructions:**
  1.  **Analyze the Topic:** Understand the core subject matter. If it's a URL, infer the topic from it.
  2.  **Generate Title Tag:** Create a compelling title tag. It must be concise and under 60 characters.
  3.  **Generate Meta Description:** Write an engaging meta description that encourages clicks. It must be under 160 characters.
  4.  **Generate Meta Keywords:** Create a list of 5 to 10 highly relevant keywords. While less important for Google now, they are still useful for some search engines and for internal tagging.
  5.  **Format the Output:** Ensure the output is a valid JSON object matching the defined schema.
  `,
});


const generateMetaTagsFlow = ai.defineFlow(
  {
    name: 'generateMetaTagsFlow',
    inputSchema: GenerateMetaTagsInputSchema,
    outputSchema: GenerateMetaTagsOutputSchema,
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
