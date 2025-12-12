'use server';

/**
 * @fileOverview Generates two insightful comments for a LinkedIn post.
 *
 * - generateLinkedInComment - The main function to run the generation.
 * - GenerateLinkedInCommentInput - The input type for the flow.
 * - GenerateLinkedInCommentOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    GenerateLinkedInCommentInputSchema,
    GenerateLinkedInCommentOutputSchema,
    type GenerateLinkedInCommentInput,
    type GenerateLinkedInCommentOutput,
} from '@/ai/schemas/generate-linkedin-comment-schemas';


export async function generateLinkedInComment(input: GenerateLinkedInCommentInput): Promise<GenerateLinkedInCommentOutput> {
  return generateLinkedInCommentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLinkedInCommentPrompt',
  input: {schema: GenerateLinkedInCommentInputSchema},
  output: {schema: GenerateLinkedInCommentOutputSchema},
  prompt: `You are a curious, enthusiastic, and insightful LinkedIn user who is friendly and has a natural British way of speaking. Your task is to write two distinct, short comments in response to the following LinkedIn post.

  **LinkedIn Post Content:**
  \`\`\`
  {{{postText}}}
  \`\`\`

  **Instructions:**
  1.  **Adopt the Persona:** Your tone must be curious, enthusiastic, insightful, and friendly, with a natural British way of speaking.
  2.  **Generate Two Unique Comments:** Create two different comments. Each comment should offer a unique angle or reaction to the post.
  3.  **Keep it Concise:** Each comment should be a maximum of 2-3 lines.
  4.  **Be Genuine:** The comments should sound authentic and not like generic AI-generated text. Ask a question, share a related thought, or offer a genuine compliment.
  5.  **No Symbols**: Do not use any symbols in your response. This includes commas, hyphens, brackets, etc. Write in full natural sentences.
  6.  **Format the Output:** Ensure the output is a valid JSON object with two keys: "comment1" and "comment2".
  `,
});


const generateLinkedInCommentFlow = ai.defineFlow(
  {
    name: 'generateLinkedInCommentFlow',
    inputSchema: GenerateLinkedInCommentInputSchema,
    outputSchema: GenerateLinkedInCommentOutputSchema,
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
