
/**
 * @fileOverview Zod schemas and TypeScript types for the generativeFill flow.
 */

import { z } from 'genkit';

export const GenerativeFillInputSchema = z.object({
  imageDataUri: z.string().describe("A data URI of the image to edit. Must include MIME type and Base64 encoding. e.g., 'data:image/png;base64,...'"),
  prompt: z.string().describe("The text prompt describing the desired edit (e.g., 'remove the person', 'add a hat to the dog')."),
});
export type GenerativeFillInput = z.infer<typeof GenerativeFillInputSchema>;

export const GenerativeFillOutputSchema = z.object({
  generatedImageDataUri: z.string().describe("The data URI of the generated image."),
  generatedSize: z.number().optional().describe("The size of the generated image in bytes."),
  error: z.string().optional().describe("Any error message if the generation failed."),
});
export type GenerativeFillOutput = z.infer<typeof GenerativeFillOutputSchema>;
