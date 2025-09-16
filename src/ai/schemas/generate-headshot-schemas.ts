
/**
 * @fileOverview Zod schemas and TypeScript types for the generateHeadshot flow.
 */

import { z } from 'genkit';

export const GenerateHeadshotInputSchema = z.object({
  imageDataUri: z.string().describe("A data URI of the user's portrait image. Must include MIME type and Base64 encoding. e.g., 'data:image/png;base64,...'"),
  backgroundColor: z.string().describe("The desired solid background color as a hex code (e.g., '#FFFFFF' for white)."),
});
export type GenerateHeadshotInput = z.infer<typeof GenerateHeadshotInputSchema>;

export const GenerateHeadshotOutputSchema = z.object({
  headshotDataUri: z.string().describe("The data URI of the generated headshot image with the new background."),
  error: z.string().optional().describe("Any error message if the generation failed."),
});
export type GenerateHeadshotOutput = z.infer<typeof GenerateHeadshotOutputSchema>;
