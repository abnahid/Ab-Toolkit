/**
 * @fileOverview Zod schemas and TypeScript types for the generateRichSnippet flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import {z} from 'genkit';

const ArticleSchemaData = z.object({
  headline: z.string().describe('The headline of the article.'),
  authorName: z.string().describe("The name of the article's author."),
  datePublished: z.string().describe('The publication date of the article (YYYY-MM-DD format).'),
  imageUrl: z.string().url().optional().describe('The URL of a representative image for the article.'),
});

const FaqSchemaData = z.object({
  faqs: z.array(z.object({
    questionName: z.string().describe('The question.'),
    answerText: z.string().describe('The answer to the question.'),
  })).describe('A list of question and answer pairs.'),
});

export const GenerateRichSnippetInputSchema = z.union([
    z.object({ type: z.literal('Article'), data: ArticleSchemaData }),
    z.object({ type: z.literal('FAQ'), data: FaqSchemaData }),
]);
export type GenerateRichSnippetInput = z.infer<typeof GenerateRichSnippetInputSchema>;


export const GenerateRichSnippetOutputSchema = z.object({
  jsonLdScript: z.string().describe('The generated JSON-LD script tag as a string of HTML.'),
});
export type GenerateRichSnippetOutput = z.infer<typeof GenerateRichSnippetOutputSchema>;
