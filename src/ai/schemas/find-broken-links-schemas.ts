/**
 * @fileOverview Zod schemas and TypeScript types for the findBrokenLinks flow.
 */

import { z } from 'genkit';

export const LinkCheckResultSchema = z.object({
  url: z.string().url().describe('The URL that was checked.'),
  status: z.number().describe('The HTTP status code (e.g., 200, 404). 0 indicates a connection error.'),
  statusText: z.string().describe('The HTTP status text (e.g., "OK", "Not Found").'),
  foundOn: z.string().url().describe('The page where this link was discovered.'),
});
export type LinkCheckResult = z.infer<typeof LinkCheckResultSchema>;

export const FindBrokenLinksInputSchema = z.object({
  startUrl: z.string().url().describe('The starting URL for the website crawl.'),
});
export type FindBrokenLinksInput = z.infer<typeof FindBrokenLinksInputSchema>;

export const FindBrokenLinksOutputSchema = z.object({
  crawledUrl: z.string().url(),
  totalPagesCrawled: z.number(),
  totalLinksChecked: z.number(),
  brokenLinks: z.array(LinkCheckResultSchema),
  error: z.string().optional(),
});
export type FindBrokenLinksOutput = z.infer<typeof FindBrokenLinksOutputSchema>;
