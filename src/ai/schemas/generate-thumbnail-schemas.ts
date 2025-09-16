
/**
 * @fileOverview Zod schemas and TypeScript types for the generateThumbnail flow.
 */

import { z } from 'genkit';

export const GenerateThumbnailInputSchema = z.object({
  title: z.string().describe("The main text/title to display on the thumbnail."),
  stylePrompt: z.string().describe("A description of the desired style (e.g., 'bright colors, bold text, clickbait')."),
  imageDataUri: z.string().optional().describe("An optional background or subject image as a data URI."),
});
export type GenerateThumbnailInput = z.infer<typeof GenerateThumbnailInputSchema>;

export const GenerateThumbnailOutputSchema = z.object({
  thumbnailDataUri: z.string().describe("The data URI of the generated thumbnail image."),
  error: z.string().optional().describe("Any error message if the generation failed."),
});
export type GenerateThumbnailOutput = z.infer<typeof GenerateThumbnailOutputSchema>;
