'use server';

/**
 * @fileOverview Generates a color palette based on a user's prompt.
 *
 * This flow uses AI to interpret a descriptive prompt and create a set of
 * five complementary colors, returning their hex codes and descriptive names.
 *
 * - generateColorPalette - The main function to generate the palette.
 * - GenerateColorPaletteInput - The input type for the flow.
 * - GenerateColorPaletteOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateColorPaletteInputSchema = z.object({
  prompt: z.string().describe('The user\'s descriptive prompt for the color palette (e.g., "a calming palette for a yoga website").'),
});
export type GenerateColorPaletteInput = z.infer<typeof GenerateColorPaletteInputSchema>;

const ColorSchema = z.object({
    hex: z.string().regex(/^#[0-9a-f]{6}$/i).describe('The hex code for the color, e.g., "#1a2b3c".'),
    name: z.string().describe('A descriptive name for the color, e.g., "Deep Ocean Blue".'),
});

const GenerateColorPaletteOutputSchema = z.object({
  colors: z.array(ColorSchema).length(5).describe('An array of exactly 5 generated colors.'),
});
export type GenerateColorPaletteOutput = z.infer<typeof GenerateColorPaletteOutputSchema>;


export async function generateColorPalette(input: GenerateColorPaletteInput): Promise<GenerateColorPaletteOutput> {
  return generateColorPaletteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateColorPalettePrompt',
  input: {schema: GenerateColorPaletteInputSchema},
  output: {schema: GenerateColorPaletteOutputSchema},
  prompt: `You are an expert color theorist and designer. Your task is to generate a beautiful and harmonious color palette of exactly 5 colors based on the user's prompt.

  **User Prompt:**
  {{{prompt}}}

  **Instructions:**
  1.  Analyze the user's prompt to understand the desired mood, theme, and context.
  2.  Generate a palette of 5 colors that are complementary and work well together.
  3.  For each color, provide a valid 6-digit hexadecimal code (e.g., "#ff6347").
  4.  For each color, provide a simple, descriptive name (e.g., "Misty Rose", "Slate Gray").
  5.  Ensure the final output is a valid JSON object matching the defined schema.
  `,
});


const generateColorPaletteFlow = ai.defineFlow(
  {
    name: 'generateColorPaletteFlow',
    inputSchema: GenerateColorPaletteInputSchema,
    outputSchema: GenerateColorPaletteOutputSchema,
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
