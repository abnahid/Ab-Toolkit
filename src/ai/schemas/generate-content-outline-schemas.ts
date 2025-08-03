
/**
 * @fileOverview Zod schemas and TypeScript types for the generateContentOutline flow.
 */

import { z } from 'genkit';

const OutlineItemSchema = z.object({
  title: z.string().describe('The main heading or title of a section.'),
  subheadings: z.array(z.string()).describe('A list of subheadings or bullet points for that section.'),
});

export const GenerateContentOutlineInputSchema = z.object({
  topic: z.string().describe('The core topic or title of the content to be outlined.'),
});
export type GenerateContentOutlineInput = z.infer<typeof GenerateContentOutlineInputSchema>;

export const GenerateContentOutlineOutputSchema = z.object({
  outline: z.array(OutlineItemSchema).describe('A structured array representing the content outline.'),
});
export type GenerateContentOutlineOutput = z.infer<typeof GenerateContentOutlineOutputSchema>;
