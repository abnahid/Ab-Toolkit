'use server';

/**
 * @fileOverview Generates a list of frequently asked questions (FAQs) and answers based on a topic.
 *
 * This flow takes a topic (like a product name or service) and uses an AI model
 * to brainstorm relevant questions and provide clear, concise answers.
 *
 * - generateFaq - The main function to generate the FAQs.
 * - GenerateFaqInput - The input type for the flow.
 * - GenerateFaqOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const FaqItemSchema = z.object({
  question: z.string().describe('The generated frequently asked question.'),
  answer: z.string().describe('The generated answer to the question.'),
});

const GenerateFaqInputSchema = z.object({
  topic: z.string().describe('The core topic, product, or service to generate FAQs for.'),
});
export type GenerateFaqInput = z.infer<typeof GenerateFaqInputSchema>;

const GenerateFaqOutputSchema = z.object({
  faqs: z.array(FaqItemSchema).describe('A list of generated question and answer pairs.'),
});
export type GenerateFaqOutput = z.infer<typeof GenerateFaqOutputSchema>;


export async function generateFaq(input: GenerateFaqInput): Promise<GenerateFaqOutput> {
  return generateFaqFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFaqPrompt',
  input: {schema: GenerateFaqInputSchema},
  output: {schema: GenerateFaqOutputSchema},
  prompt: `You are a helpful content strategist who specializes in creating clear and concise Frequently Asked Questions (FAQs). Your task is to generate a list of 8 relevant FAQs based on the provided topic.

  **Topic:**
  {{{topic}}}

  **Instructions:**
  1.  Think about what a potential customer or user would want to know about this topic.
  2.  Generate a list of 8 unique and relevant questions.
  3.  For each question, provide a clear, helpful, and concise answer.
  4.  The tone should be helpful and straightforward.
  5.  Format the output as a valid JSON object with a single key "faqs" containing an array of question/answer objects.
  `,
});


const generateFaqFlow = ai.defineFlow(
  {
    name: 'generateFaqFlow',
    inputSchema: GenerateFaqInputSchema,
    outputSchema: GenerateFaqOutputSchema,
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
