/**
 * @fileOverview Zod schemas and TypeScript types for the checkHttpsRedirect flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import {z} from 'genkit';

export const CheckHttpsRedirectInputSchema = z.object({
  domain: z.string().describe('The domain name to check (e.g., example.com).'),
});
export type CheckHttpsRedirectInput = z.infer<typeof CheckHttpsRedirectInputSchema>;

export const CheckHttpsRedirectOutputSchema = z.object({
  domain: z.string().describe('The domain that was checked.'),
  status: z.enum(['success', 'failure', 'error']).describe('The overall status of the redirect check.'),
  message: z.string().describe('A human-readable message describing the result.'),
  details: z.object({
    statusCode: z.number().optional().describe('The HTTP status code of the response (e.g., 301, 200).'),
    redirectLocation: z.string().url().optional().describe('The URL the domain redirected to.'),
  }).optional(),
});
export type CheckHttpsRedirectOutput = z.infer<typeof CheckHttpsRedirectOutputSchema>;
