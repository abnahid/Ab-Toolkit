
/**
 * @fileOverview Zod schemas and TypeScript types for the paraphraseContent flow.
 */

import { z } from 'genkit';

export const ParaphraseContentInputSchema = z.object({
  text: z.string().describe('The original text to be paraphrased.'),
  tone: z.string().describe('The desired tone for the rewritten text (e.g., "SEO-friendly and natural", "more professional", "simpler").'),
});
export type ParaphraseContentInput = z.infer<typeof ParaphraseContentInputSchema>;

export const ParaphraseContentOutputSchema = z.object({
  rewrittenText: z.string().describe('The paraphrased version of the text.'),
});
export type ParaphraseContentOutput = z.infer<typeof ParaphraseContentOutputSchema>;
