
'use server';
/**
 * @fileOverview An AI flow to optimize images.
 *
 * This flow takes an image as a data URI, and can convert it to a different
 * format (WebP, PNG, JPEG) and adjust the quality for compression.
 *
 * - optimizeImage - The main function to run the optimization.
 * - OptimizeImageInput - The input type for the flow.
 * - OptimizeImageOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SupportedFormatSchema = z.enum(['webp', 'png', 'jpeg']);

export const OptimizeImageInputSchema = z.object({
  imageDataUri: z.string().describe("A data URI of the image to optimize. Must include MIME type and Base64 encoding. e.g., 'data:image/png;base64,...'"),
  targetFormat: SupportedFormatSchema.describe("The desired output format for the image."),
  quality: z.number().min(10).max(100).describe("The quality setting for the output image (10-100). Higher is better quality, larger file size. Not applicable for PNG."),
});
export type OptimizeImageInput = z.infer<typeof OptimizeImageInputSchema>;

export const OptimizeImageOutputSchema = z.object({
  optimizedImageDataUri: z.string().describe("The data URI of the optimized image."),
  optimizedSize: z.number().describe("The size of the optimized image in bytes."),
  error: z.string().optional().describe("Any error message if the optimization failed."),
});
export type OptimizeImageOutput = z.infer<typeof OptimizeImageOutputSchema>;


const prompt = ai.definePrompt({
    name: 'optimizeImagePrompt',
    input: { schema: OptimizeImageInputSchema },
    // We are not using a structured output here because the primary output is the image itself.
    // The flow will construct the final JSON output.
    prompt: `
        You are an expert image processing engine.
        Your task is to take the provided image, convert it to the specified format, and apply the given quality setting.

        Instructions:
        1. Do not respond with any text.
        2. Your one and only output should be the processed image file.
        3. Convert the following image to {{{targetFormat}}} with a quality of {{{quality}}}.

        Image:
        {{media url=imageDataUri}}
    `,
    config: {
        // We expect an IMAGE response from the model.
        responseModalities: ['IMAGE'],
    }
});


export async function optimizeImage(input: OptimizeImageInput): Promise<OptimizeImageOutput> {
  return optimizeImageFlow(input);
}


const optimizeImageFlow = ai.defineFlow(
  {
    name: 'optimizeImageFlow',
    inputSchema: OptimizeImageInputSchema,
    outputSchema: OptimizeImageOutputSchema,
  },
  async (input) => {
    try {
        const { media, usage } = await ai.generate({
            model: 'googleai/gemini-2.5-flash-image-preview',
             prompt: `
                You are an expert image processing engine.
                Your task is to take the provided image, convert it to the specified format, and apply the given quality setting.

                Instructions:
                1. Do not respond with any text.
                2. Your one and only output should be the processed image file.
                3. Convert the following image to ${input.targetFormat} with a quality of ${input.quality}.

                Image:
                `,
            input: {
                media: { url: input.imageDataUri }
            },
            config: {
                responseModalities: ['IMAGE'],
            }
        });

        if (!media?.url) {
            return {
                optimizedImageDataUri: '',
                optimizedSize: 0,
                error: 'The AI model did not return an image. Please try again.',
            };
        }

        // Calculate the size of the base64 string
        const base64Data = media.url.substring(media.url.indexOf(',') + 1);
        const imageSizeInBytes = Buffer.from(base64Data, 'base64').length;

        return {
            optimizedImageDataUri: media.url,
            optimizedSize: imageSizeInBytes,
        };

    } catch (e: any) {
         console.error("Image optimization flow failed:", e);
         return {
            optimizedImageDataUri: '',
            optimizedSize: 0,
            error: e.message || 'An unexpected error occurred during image optimization.',
        };
    }
  }
);
