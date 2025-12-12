'use server';

/**
 * @fileOverview Calculates the Flesch-Kincaid readability score and grade level for a given text.
 *
 * - calculateReadabilityScore - The main function to run the analysis.
 * - CalculateReadabilityScoreInput - The input type for the flow.
 * - CalculateReadabilityScoreOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
    CalculateReadabilityScoreInputSchema,
    CalculateReadabilityScoreOutputSchema,
    type CalculateReadabilityScoreInput,
    type CalculateReadabilityScoreOutput,
} from '@/ai/schemas/calculate-readability-score-schemas';


export async function calculateReadabilityScore(input: CalculateReadabilityScoreInput): Promise<CalculateReadabilityScoreOutput> {
  return calculateReadabilityScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calculateReadabilityScorePrompt',
  input: {schema: CalculateReadabilityScoreInputSchema},
  output: {schema: CalculateReadabilityScoreOutputSchema},
  prompt: `You are an expert in content analysis and linguistics, specializing in readability metrics. Your task is to analyze the provided text and calculate its Flesch-Kincaid readability scores.

  **Text to Analyze:**
  \`\`\`
  {{{text}}}
  \`\`\`

  **Instructions:**
  1.  **Analyze the Text:** Carefully examine the provided text for sentence length, word length, and syllable count.
  2.  **Calculate Flesch Reading Ease:** Use the Flesch Reading Ease formula (206.835 – 1.015 * (total words / total sentences) – 84.6 * (total syllables / total words)) to determine the score. The score will be between 0 and 100, where higher scores indicate easier readability.
  3.  **Calculate Flesch-Kincaid Grade Level:** Use the Flesch-Kincaid Grade Level formula (0.39 * (total words / total sentences) + 11.8 * (total syllables / total words) – 15.59) to determine the US school grade level required to understand the text.
  4.  **Provide Interpretation:** Based on the Flesch Reading Ease score, provide a brief interpretation of the text's readability (e.g., "Very easy to read," "Plain English," "Fairly difficult to read").
  5.  **Format the Output:** Ensure the output is a valid JSON object matching the defined schema, with numerical values for the scores and string values for the grade level and interpretation.
  `,
});


const calculateReadabilityScoreFlow = ai.defineFlow(
  {
    name: 'calculateReadabilityScoreFlow',
    inputSchema: CalculateReadabilityScoreInputSchema,
    outputSchema: CalculateReadabilityScoreOutputSchema,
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
