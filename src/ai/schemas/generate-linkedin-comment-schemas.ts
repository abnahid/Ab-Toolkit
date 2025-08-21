
/**
 * @fileOverview Zod schemas and TypeScript types for the generateLinkedInComment flow.
 */

import { z } from 'genkit';

export const GenerateLinkedInCommentInputSchema = z.object({
  postText: z.string().describe('The full text content of the LinkedIn post to comment on.'),
});
export type GenerateLinkedInCommentInput = z.infer<typeof GenerateLinkedInCommentInputSchema>;

export const GenerateLinkedInCommentOutputSchema = z.object({
  comment1: z.string().describe('The first generated comment option.'),
  comment2: z.string().describe('The second generated comment option.'),
});
export type GenerateLinkedInCommentOutput = z.infer<typeof GenerateLinkedInCommentOutputSchema>;
