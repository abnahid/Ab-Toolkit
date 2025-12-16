/**
 * @fileOverview Zod schemas and TypeScript types for the checkLinksOnPage flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import { z } from 'genkit';

export const LinkStatusSchema = z.object({
    url: z.string().url().describe('The URL of the link that was checked.'),
    status: z.number().describe('The HTTP status code of the response.'),
    statusText: z.string().describe('The status text of the response (e.g., "OK", "Not Found").'),
});
export type LinkStatus = z.infer<typeof LinkStatusSchema>;

export const CheckLinksOnPageInputSchema = z.object({
  url: z.string().url().describe('The URL of the page to scan for broken links.'),
});
export type CheckLinksOnPageInput = z.infer<typeof CheckLinksOnPageInputSchema>;

export const CheckLinksOnPageOutputSchema = z.object({
  scannedUrl: z.string().url().describe('The URL that was scanned.'),
  links: z.array(LinkStatusSchema).describe('A list of all links found on the page and their status.'),
  error: z.string().optional().describe('Any error message if the scan failed.'),
});
export type CheckLinksOnPageOutput = z.infer<typeof CheckLinksOnPageOutputSchema>;
