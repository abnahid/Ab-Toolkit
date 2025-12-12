'use server';

/**
 * @fileOverview Generates engaging blog post topic ideas based on a keyword.
 *
 * This flow takes a keyword and uses an AI model to brainstorm a list of
 * creative, catchy, and SEO-friendly blog post titles.
 *
 * - generateBlogTopics - The main function to generate topic ideas.
 * - GenerateBlogTopicsInput - The input type for the flow.
 * - GenerateBlogTopicsOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateBlogTopicsInputSchema = z.object({
  keyword: z.string().describe('The core keyword or topic to generate blog ideas for.'),
});
export type GenerateBlogTopicsInput = z.infer<typeof GenerateBlogTopicsInputSchema>;

const GenerateBlogTopicsOutputSchema = z.object({
  topics: z.array(z.string()).describe('A list of generated blog post topic ideas.'),
});
export type GenerateBlogTopicsOutput = z.infer<typeof GenerateBlogTopicsOutputSchema>;


export async function generateBlogTopics(input: GenerateBlogTopicsInput): Promise<GenerateBlogTopicsOutput> {
  return generateBlogTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogTopicsPrompt',
  input: {schema: GenerateBlogTopicsInputSchema},
  output: {schema: GenerateBlogTopicsOutputSchema},
  prompt: `You are an expert content strategist and a creative blog title writer. Your task is to generate a list of 10 engaging and SEO-friendly blog post ideas based on a given keyword.

  **Keyword:**
  {{{keyword}}}

  **Instructions:**
  1.  Generate a diverse list of 10 topic ideas.
  2.  The topics should be catchy and make a user want to click.
  3.  Include different types of titles, such as "how-to" guides, listicles (e.g., "7 Ways to..."), question-based titles, and controversial or intriguing takes on the topic.
  4.  Ensure the topics are relevant to the provided keyword.
  5.  Format the output as a valid JSON object with a single key "topics" containing an array of the generated topic strings.
  `,
});


const generateBlogTopicsFlow = ai.defineFlow(
  {
    name: 'generateBlogTopicsFlow',
    inputSchema: GenerateBlogTopicsInputSchema,
    outputSchema: GenerateBlogTopicsOutputSchema,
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
