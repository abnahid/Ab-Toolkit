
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

const ReviewSchemaData = z.object({
  itemName: z.string().describe('The name of the item being reviewed.'),
  authorName: z.string().describe('The name of the reviewer.'),
  ratingValue: z.number().min(1).max(5).describe('The rating given to the item (e.g., 4.5).'),
  bestRating: z.number().optional().default(5).describe('The best possible rating (e.g., 5).'),
  worstRating: z.number().optional().default(1).describe('The worst possible rating (e.g., 1).'),
});

const OrganizationSchemaData = z.object({
  name: z.string().describe('The name of the organization.'),
  url: z.string().url().describe('The official URL of the organization.'),
  logoUrl: z.string().url().optional().describe('The URL of the organization\'s logo.'),
  streetAddress: z.string().optional().describe('The street address.'),
  city: z.string().optional().describe('The city.'),
  state: z.string().optional().describe('The state or province.'),
  postalCode: z.string().optional().describe('The postal code.'),
  country: z.string().optional().describe('The country.'),
});

const PersonSchemaData = z.object({
    name: z.string().describe('The name of the person.'),
    url: z.string().url().optional().describe('A URL of a page about the person.'),
    jobTitle: z.string().optional().describe('The person\'s job title.'),
    imageUrl: z.string().url().optional().describe('A URL of a photo of the person.'),
});


export const GenerateRichSnippetInputSchema = z.union([
    z.object({ type: z.literal('Article'), data: ArticleSchemaData }),
    z.object({ type: z.literal('FAQ'), data: FaqSchemaData }),
    z.object({ type: z.literal('Review'), data: ReviewSchemaData }),
    z.object({ type: z.literal('Organization'), data: OrganizationSchemaData }),
    z.object({ type: z.literal('Person'), data: PersonSchemaData }),
]);
export type GenerateRichSnippetInput = z.infer<typeof GenerateRichSnippetInputSchema>;


export const GenerateRichSnippetOutputSchema = z.object({
  jsonLdScript: z.string().describe('The generated JSON-LD script tag as a string of HTML.'),
});
export type GenerateRichSnippetOutput = z.infer<typeof GenerateRichSnippetOutputSchema>;
