'use server';

/**
 * @fileOverview A flow to paraphrase or rewrite text based on a selected tone.
 *
 * - paraphraseContent - The main function to run the paraphrasing.
 * - ParaphraseContentInput - The input type for the flow.
 * - ParaphraseContentOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    ParaphraseContentInputSchema,
    ParaphraseContentOutputSchema,
    type ParaphraseContentInput,
    type ParaphraseContentOutput,
} from '@/ai/schemas/paraphrase-content-schemas';


export async function paraphraseContent(input: ParaphraseContentInput): Promise<ParaphraseContentOutput> {
  return paraphraseContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'paraphraseContentPrompt',
  input: {schema: ParaphraseContentInputSchema},
  output: {schema: ParaphraseContentOutputSchema},
  prompt: `You are an expert copywriter and editor. Your task is to rewrite the following text in a more "{{{tone}}}" style.

  **Instructions:**
  1.  Analyze the original text to understand its core message.
  2.  Rewrite the text completely, adhering strictly to the requested tone.
  3.  Ensure the rewritten version is clear, grammatically correct, and maintains the original meaning.
  4.  Do not add any commentary or explanations, only provide the rewritten text.

  **Original Text:**
  \`\`\`
  {{{text}}}
  \`\`\`

  **Desired Tone:** {{{tone}}}

  Rewrite the text now.
  `,
});


const paraphraseContentFlow = ai.defineFlow(
  {
    name: 'paraphraseContentFlow',
    inputSchema: ParaphraseContentInputSchema,
    outputSchema: ParaphraseContentOutputSchema,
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
