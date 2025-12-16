
'use server';
/**
 * @fileOverview An AI flow to perform generative fill on an image.
 *
 * This flow takes a base image and a text prompt to add, remove, or modify
 * parts of the image using a generative model.
 *
 * - generativeFill - The main function to run the image generation.
 * - GenerativeFillInput - The input type for the flow.
 * - GenerativeFillOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    GenerativeFillInputSchema,
    GenerativeFillOutputSchema,
    type GenerativeFillInput,
    type GenerativeFillOutput,
} from '@/ai/schemas/generative-fill-schemas';


export async function generativeFill(input: GenerativeFillInput): Promise<GenerativeFillOutput> {
  return generativeFillFlow(input);
}


const generativeFillFlow = ai.defineFlow(
  {
    name: 'generativeFillFlow',
    inputSchema: GenerativeFillInputSchema,
    outputSchema: GenerativeFillOutputSchema,
  },
  async ({ imageDataUri, prompt }) => {
    try {
        const { media } = await ai.generate({
          model: googleAI.model('gemini-1.5-flash-image-preview'),
          prompt: [
            {media: {url: imageDataUri}},
            {text: prompt},
          ],
          config: {
            // This model requires both TEXT and IMAGE modalities.
            responseModalities: ['TEXT', 'IMAGE'],
          },
        });

        if (!media?.url) {
            return {
                generatedImageDataUri: '',
                error: 'The AI model did not return an image. It might have refused the prompt. Please try again with a different prompt.',
            };
        }

        // Calculate the size of the base64 string
        const base64Data = media.url.substring(media.url.indexOf(',') + 1);
        const imageSizeInBytes = Buffer.from(base64Data, 'base64').length;

        return {
            generatedImageDataUri: media.url,
            generatedSize: imageSizeInBytes,
        };

    } catch (e: any) {
         console.error("Generative fill flow failed:", e);
         return {
            generatedImageDataUri: '',
            generatedSize: 0,
            error: e.message || 'An unexpected error occurred during image generation.',
        };
    }
  }
);
