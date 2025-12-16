
'use server';
/**
 * @fileOverview An AI flow to generate a professional headshot by removing the background.
 *
 * This flow takes a user's photo and a desired solid background color,
 * then uses an AI model to replace the original background.
 *
 * - generateHeadshot - The main function to run the image generation.
 * - GenerateHeadshotInput - The input type for the flow.
 * - GenerateHeadshotOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    GenerateHeadshotInputSchema,
    GenerateHeadshotOutputSchema,
    type GenerateHeadshotInput,
    type GenerateHeadshotOutput,
} from '@/ai/schemas/generate-headshot-schemas';


export async function generateHeadshot(input: GenerateHeadshotInput): Promise<GenerateHeadshotOutput> {
  return generateHeadshotFlow(input);
}


const generateHeadshotFlow = ai.defineFlow(
  {
    name: 'generateHeadshotFlow',
    inputSchema: GenerateHeadshotInputSchema,
    outputSchema: GenerateHeadshotOutputSchema,
  },
  async ({ imageDataUri, backgroundColor }) => {
    try {
        const { media } = await ai.generate({
          model: googleAI.model('gemini-1.5-flash-image-preview'),
          prompt: [
            { media: { url: imageDataUri } },
            { text: `Carefully cut out the person from the background. Place the person on a new, clean, solid background with the color ${backgroundColor}. The final image should look like a professional studio headshot. Ensure the output image has a 1:1 square aspect ratio.` },
          ],
          config: {
            // This model requires both TEXT and IMAGE modalities.
            responseModalities: ['TEXT', 'IMAGE'],
            // Specify the desired aspect ratio for the output
            aspectRatio: '1:1',
          },
        });

        if (!media?.url) {
            return {
                headshotDataUri: '',
                error: 'The AI model did not return an image. It might have refused the prompt. Please try again with a clear portrait photo.',
            };
        }

        return {
            headshotDataUri: media.url,
        };

    } catch (e: any) {
         console.error("Headshot generation flow failed:", e);
         return {
            headshotDataUri: '',
            error: e.message || 'An unexpected error occurred during headshot generation.',
        };
    }
  }
);
