
'use server';
/**
 * @fileOverview An AI flow to generate a video thumbnail.
 *
 * This flow takes a title, a style prompt, and an optional image to
 * create a compelling, "viral-style" thumbnail for videos.
 *
 * - generateThumbnail - The main function to run the image generation.
 * - GenerateThumbnailInput - The input type for the flow.
 * - GenerateThumbnailOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    GenerateThumbnailInputSchema,
    GenerateThumbnailOutputSchema,
    type GenerateThumbnailInput,
    type GenerateThumbnailOutput,
} from '@/ai/schemas/generate-thumbnail-schemas';

export async function generateThumbnail(input: GenerateThumbnailInput): Promise<GenerateThumbnailOutput> {
  return generateThumbnailFlow(input);
}


const generateThumbnailFlow = ai.defineFlow(
  {
    name: 'generateThumbnailFlow',
    inputSchema: GenerateThumbnailInputSchema,
    outputSchema: GenerateThumbnailOutputSchema,
  },
  async ({ title, stylePrompt, imageDataUri }) => {
    try {
        const promptItems = [];
        
        if (imageDataUri) {
            promptItems.push({ media: { url: imageDataUri } });
        }
        
        promptItems.push({ 
            text: `Create a viral YouTube thumbnail. The thumbnail must have a 16:9 aspect ratio.
            The main title on the thumbnail must be "${title}".
            The overall style should be: "${stylePrompt}".
            Make the text large, bold, and easy to read. Use high-contrast colors.
            If an image was provided, use it as the main subject or background, integrating it seamlessly into the design.`
        });
        

        const { media } = await ai.generate({
          model: googleAI.model('gemini-1.5-flash-image-preview'),
          prompt: promptItems,
          config: {
            // This model requires both TEXT and IMAGE modalities if an image is provided.
            responseModalities: ['TEXT', 'IMAGE'],
            // Specify the desired aspect ratio for the output
            aspectRatio: '16:9',
          },
        });

        if (!media?.url) {
            return {
                thumbnailDataUri: '',
                error: 'The AI model did not return an image. It might have refused the prompt. Please try again with a different prompt.',
            };
        }

        return {
            thumbnailDataUri: media.url,
        };

    } catch (e: any) {
         console.error("Thumbnail generation flow failed:", e);
         return {
            thumbnailDataUri: '',
            error: e.message || 'An unexpected error occurred during thumbnail generation.',
        };
    }
  }
);
