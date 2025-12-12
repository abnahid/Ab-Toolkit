'use server';

/**
 * @fileOverview Generates HTML/React code snippets from a description.
 *
 * This flow takes a user's description of a component or piece of logic
 * and uses an AI model to generate the corresponding code.
 *
 * - generateCodeSnippet - The main function to generate the code.
 * - GenerateCodeSnippetInput - The input type for the flow.
 * - GenerateCodeSnippetOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateCodeSnippetInputSchema = z.object({
  prompt: z.string().describe('The user\'s description of the code to generate.'),
});
export type GenerateCodeSnippetInput = z.infer<typeof GenerateCodeSnippetInputSchema>;

const GenerateCodeSnippetOutputSchema = z.object({
  code: z.string().describe('The generated code snippet.'),
});
export type GenerateCodeSnippetOutput = z.infer<typeof GenerateCodeSnippetOutputSchema>;


export async function generateCodeSnippet(input: GenerateCodeSnippetInput): Promise<GenerateCodeSnippetOutput> {
  return generateCodeSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeSnippetPrompt',
  input: {schema: GenerateCodeSnippetInputSchema},
  output: {schema: GenerateCodeSnippetOutputSchema},
  prompt: `You are an expert web developer specializing in React, Next.js, Tailwind CSS, and shadcn/ui components. Your task is to generate a single, self-contained React component file based on the user's prompt.

  **User Prompt:**
  {{{prompt}}}

  **Instructions:**
  1.  Generate a complete React component within a single file. Include necessary imports from 'react', 'lucide-react', and '@/components/ui/...'.
  2.  Use functional components with hooks.
  3.  Use Tailwind CSS for styling. Do not use inline styles.
  4.  Leverage shadcn/ui components where appropriate (e.g., <Button>, <Card>, <Input>). Assume all shadcn/ui components are available at '@/components/ui/...'.
  5.  The generated code should be clean, readable, and production-ready.
  6.  Do not include any explanations, markdown, or text outside of the code itself. The output must be only the raw code for the component.
  7.  Ensure the component is exported by default.
  8.  Use placeholder images from https://placehold.co if images are needed. For example: https://placehold.co/600x400.png

  Format the output as a valid JSON object with a single key "code" containing the generated code string.
  `,
});


const generateCodeSnippetFlow = ai.defineFlow(
  {
    name: 'generateCodeSnippetFlow',
    inputSchema: GenerateCodeSnippetInputSchema,
    outputSchema: GenerateCodeSnippetOutputSchema,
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
