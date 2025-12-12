'use server';

/**
 * @fileOverview Generates a comprehensive, SEO-optimized blog post.
 * 
 * This flow takes a title, keywords, a short description, and a tone, and produces
 * a full blog post, along with SEO metadata and keyword analysis.
 *
 * - generateSeoBlog - The main function to generate the blog post.
 * - GenerateSeoBlogInput - The input type for the flow.
 * - GenerateSeoBlogOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateSeoBlogInputSchema = z.object({
  title: z.string().describe('The main title of the blog post.'),
  keywords: z.string().describe('A comma-separated list of primary keywords to focus on.'),
  description: z.string().describe('A short description of what the blog post should be about. This provides context for the AI.'),
  tone: z.string().describe('The desired tone or style of the blog post (e.g., natural, friendly, professional).'),
});
export type GenerateSeoBlogInput = z.infer<typeof GenerateSeoBlogInputSchema>;

const GenerateSeoBlogOutputSchema = z.object({
  seoTitle: z.string().describe('An SEO-optimized title for the blog post, under 60 characters.'),
  seoMetaDescription: z.string().describe('An SEO-optimized meta description for the blog post, under 160 characters.'),
  blogContent: z.string().describe('The full content of the blog post, formatted in Markdown, with a minimum of 500 to 1000 words.'),
  suggestedKeywords: z.array(z.string()).describe('A list of high-quality, related SEO keywords that could also be targeted.'),
  usedKeywords: z.array(z.string()).describe('A list of the keywords from the input that were naturally integrated into the blog content.'),
});
export type GenerateSeoBlogOutput = z.infer<typeof GenerateSeoBlogOutputSchema>;


export async function generateSeoBlog(input: GenerateSeoBlogInput): Promise<GenerateSeoBlogOutput> {
  return generateSeoBlogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSeoBlogPostPrompt',
  input: {schema: GenerateSeoBlogInputSchema},
  output: {schema: GenerateSeoBlogOutputSchema},
  prompt: `You are an expert SEO content strategist and copywriter. Your task is to generate a comprehensive, high-quality blog post based on the provided inputs.

  **Instructions:**

  1.  **Blog Post Generation:**
      *   Write a natural-flowing, engaging blog post with a word count between 500 and 1000 words.
      *   The tone of the blog post must be: {{{tone}}}.
      *   Naturally incorporate the provided keywords throughout the content. Do not just stuff them in.
      *   The blog content should be well-structured with headings, subheadings, and paragraphs. Use Markdown for formatting.

  2.  **SEO Metadata:**
      *   Create a compelling, SEO-optimized title (under 60 characters).
      *   Create a concise, SEO-optimized meta description (under 160 characters).

  3.  **Keyword Analysis:**
      *   Analyze the topic and suggest a list of 5-10 additional high-quality SEO keywords that are relevant and could improve ranking.
      *   From the original keywords provided, list which ones you were able to successfully incorporate into the blog content.

  **Inputs:**
  *   **Blog Title:** {{{title}}}
  *   **Keywords:** {{{keywords}}}
  *   **Short Description:** {{{description}}}

  Generate the full response now based on these instructions.
  `,
});


const generateSeoBlogFlow = ai.defineFlow(
  {
    name: 'generateSeoBlogFlow',
    inputSchema: GenerateSeoBlogInputSchema,
    outputSchema: GenerateSeoBlogOutputSchema,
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
