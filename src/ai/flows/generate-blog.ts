'use server';

/**
 * @fileOverview Generates a blog post based on a title and keywords.
 *
 * - generateBlog - A function that generates a blog post.
 * - GenerateBlogInput - The input type for the generateBlog function.
 * - GenerateBlogOutput - The return type for the generateBlog function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogInputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  keywords: z.string().describe('A comma-separated list of keywords for SEO.'),
});
export type GenerateBlogInput = z.infer<typeof GenerateBlogInputSchema>;

const GenerateBlogOutputSchema = z.object({
  blogContent: z.string().describe('The full, SEO-optimized content of the blog post, formatted in Markdown.'),
});
export type GenerateBlogOutput = z.infer<typeof GenerateBlogOutputSchema>;

export async function generateBlog(input: GenerateBlogInput): Promise<GenerateBlogOutput> {
  return generateBlogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogPostPrompt',
  input: {schema: GenerateBlogInputSchema},
  output: {schema: GenerateBlogOutputSchema},
  prompt: `You are an expert content creator specializing in writing fully SEO-optimized blog posts.

  Given the following title and keywords, generate a comprehensive, engaging, and well-structured blog post. The output should be in Markdown format.

  Title: {{{title}}}
  Keywords: {{{keywords}}}

  Generate the blog post now.
  `,
});

const generateBlogFlow = ai.defineFlow(
  {
    name: 'generateBlogFlow',
    inputSchema: GenerateBlogInputSchema,
    outputSchema: GenerateBlogOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
