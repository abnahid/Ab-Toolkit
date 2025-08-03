
'use server';

/**
 * @fileOverview Generates a structured content outline for a given topic.
 *
 * This flow takes a topic and uses an AI model to create a comprehensive
 * and logical outline for a blog post or article.
 *
 * - generateContentOutline - The main function to run the outline generation.
 * - GenerateContentOutlineInput - The input type for the flow.
 * - GenerateContentOutlineOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutlineItemSchema = z.object({
  title: z.string().describe('The main heading or title of a section.'),
  subheadings: z.array(z.string()).describe('A list of subheadings or bullet points for that section.'),
});

export const GenerateContentOutlineInputSchema = z.object({
  topic: z.string().describe('The core topic or title of the content to be outlined.'),
});
export type GenerateContentOutlineInput = z.infer<typeof GenerateContentOutlineInputSchema>;

export const GenerateContentOutlineOutputSchema = z.object({
  outline: z.array(OutlineItemSchema).describe('A structured array representing the content outline.'),
});
export type GenerateContentOutlineOutput = z.infer<typeof GenerateContentOutlineOutputSchema>;


export async function generateContentOutline(input: GenerateContentOutlineInput): Promise<GenerateContentOutlineOutput> {
  return generateContentOutlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentOutlinePrompt',
  input: {schema: GenerateContentOutlineInputSchema},
  output: {schema: GenerateContentOutlineOutputSchema},
  prompt: `You are an expert content strategist and editor. Your task is to create a well-structured and comprehensive outline for an article or blog post based on the given topic.

  **Topic:**
  {{{topic}}}

  **Instructions:**
  1.  Create a logical flow for the content, starting with an introduction, followed by several main body sections, and ending with a conclusion.
  2.  The outline should consist of a series of main section titles.
  3.  Under each main section title, provide a list of relevant subheadings or key bullet points that should be covered in that section.
  4.  The introduction should have subheadings like "Hook" and "Thesis Statement".
  5.  The conclusion should have subheadings like "Summary of Key Points" and "Call to Action".
  6.  Ensure the outline is thorough and provides a clear roadmap for a writer.
  7.  Format the output as a valid JSON object matching the defined schema.
  `,
});


const generateContentOutlineFlow = ai.defineFlow(
  {
    name: 'generateContentOutlineFlow',
    inputSchema: GenerateContentOutlineInputSchema,
    outputSchema: GenerateContentOutlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
