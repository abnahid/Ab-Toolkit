'use server';

/**
 * @fileOverview Generates a compelling product description based on product details.
 *
 * This flow takes a product's name, features, target audience, and desired tone,
 * and uses an AI model to craft a persuasive and engaging description.
 *
 * - generateProductDescription - The main function to generate the description.
 * - GenerateProductDescriptionInput - The input type for the flow.
 * - GenerateProductDescriptionOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  features: z.string().describe('The key features of the product, ideally as a comma-separated list or bullet points.'),
  targetAudience: z.string().describe('The intended audience for the product (e.g., "young professionals", "eco-conscious families").'),
  tone: z.string().describe('The desired tone for the description (e.g., "professional", "playful", "luxurious", "technical").'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;


export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert e-commerce copywriter. Your task is to write a compelling product description based on the provided details.

  **Product Name:**
  {{{productName}}}

  **Key Features:**
  {{{features}}}

  **Target Audience:**
  {{{targetAudience}}}

  **Tone:**
  {{{tone}}}

  **Instructions:**
  1.  Start with a catchy opening sentence that grabs the reader's attention.
  2.  Weave the key features into a narrative that highlights the benefits for the target audience.
  3.  Maintain the specified tone throughout the description.
  4.  The description should be concise but persuasive, aiming for 2-4 paragraphs.
  5.  End with a strong call to action or a concluding sentence that reinforces the product's value.
  6.  Format the output as a valid JSON object with a single key "description" containing the generated text.
  `,
});


const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: prompt.template,
      input,
      model: googleAI.model('gemini-1.5-flash'),
      output: {
        schema: prompt.output.schema,
      },
    });
    return output!;
  }
);
