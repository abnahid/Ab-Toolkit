
/**
 * @fileOverview Zod schemas and TypeScript types for the calculateReadabilityScore flow.
 */

import { z } from 'genkit';

export const CalculateReadabilityScoreInputSchema = z.object({
  text: z.string().describe('The block of text to be analyzed for readability.'),
});
export type CalculateReadabilityScoreInput = z.infer<typeof CalculateReadabilityScoreInputSchema>;

export const CalculateReadabilityScoreOutputSchema = z.object({
  fleschReadingEase: z.number().describe('The Flesch Reading Ease score (0-100). Higher is easier.'),
  fleschKincaidGradeLevel: z.number().describe('The U.S. school grade level required to understand the text.'),
  interpretation: z.string().describe('A brief, human-readable interpretation of the reading ease score.'),
});
export type CalculateReadabilityScoreOutput = z.infer<typeof CalculateReadabilityScoreOutputSchema>;
