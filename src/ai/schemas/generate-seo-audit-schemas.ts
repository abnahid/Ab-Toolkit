
/**
 * @fileOverview Zod schemas and TypeScript types for the generateSeoAudit flow.
 */

import { z } from 'genkit';

const StatusSchema = z.enum(['good', 'average', 'bad']);

const TitleSchema = z.object({
    status: StatusSchema,
    length: z.number().describe('Character count of the title.'),
    content: z.string().describe('The content of the title tag.'),
});

const MetaDescriptionSchema = z.object({
    status: StatusSchema,
    length: z.number().describe('Character count of the meta description.'),
    content: z.string().describe('The content of the meta description tag.'),
});

const H1Schema = z.object({
    status: StatusSchema,
    count: z.number().describe('The number of H1 tags found.'),
    content: z.array(z.string()).describe('The content of the H1 tags.'),
});

const H2Schema = z.object({
    status: StatusSchema,
    count: z.number().describe('The number of H2 tags found.'),
});

const MissingAltsSchema = z.object({
    status: StatusSchema,
    count: z.number().describe('The number of images missing alt tags.'),
});

export const GenerateSeoAuditInputSchema = z.object({
  url: z.string().url().describe('The URL of the page to audit.'),
});
export type GenerateSeoAuditInput = z.infer<typeof GenerateSeoAuditInputSchema>;

export const GenerateSeoAuditOutputSchema = z.object({
  onPageBasics: z.object({
    title: TitleSchema,
    metaDescription: MetaDescriptionSchema,
  }).optional(),
  contentAnalysis: z.object({
    h1: H1Schema,
    h2: H2Schema,
    wordCount: z.number().describe('The total word count of the page body.'),
  }).optional(),
  imageAnalysis: z.object({
    missingAlts: MissingAltsSchema,
  }).optional(),
  linkAnalysis: z.object({
    internalLinks: z.number().describe('The number of internal links.'),
    externalLinks: z.number().describe('The number of external links.'),
  }).optional(),
  error: z.string().optional().describe('Any error message if the audit failed.'),
});
export type GenerateSeoAuditOutput = z.infer<typeof GenerateSeoAuditOutputSchema>;
