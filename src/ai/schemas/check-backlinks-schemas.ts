
/**
 * @fileOverview Zod schemas and TypeScript types for the checkBacklinks flow.
 */

import { z } from 'genkit';

export const BacklinkSchema = z.object({
    sourceUrl: z.string().url().describe('The URL of the page containing the backlink.'),
    anchorText: z.string().describe('The anchor text of the backlink.'),
    linkInfluenceScore: z.string().describe('The Link Influence Score (LIS) of the backlink.'),
    dateFound: z.string().describe('The date the backlink was first found.'),
});
export type Backlink = z.infer<typeof BacklinkSchema>;

export const CheckBacklinksInputSchema = z.object({
  domain: z.string().describe('The domain to check for backlinks (e.g., example.com).'),
});
export type CheckBacklinksInput = z.infer<typeof CheckBacklinksInputSchema>;

export const CheckBacklinksOutputSchema = z.object({
  domain: z.string().describe('The domain that was checked.'),
  backlinks: z.array(BacklinkSchema).describe('A list of backlinks found for the domain.'),
  error: z.string().optional().describe('Any error message if the scan failed.'),
});
export type CheckBacklinksOutput = z.infer<typeof CheckBacklinksOutputSchema>;
