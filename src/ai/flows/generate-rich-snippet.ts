
'use server';
/**
 * @fileOverview Generates Google Rich Snippet (structured data) JSON-LD scripts.
 *
 * This flow takes a specified schema type ('Article' or 'FAQ') and the
 * relevant data to construct a valid JSON-LD script tag.
 *
 * - generateRichSnippet - The main function to generate the schema.
 * - GenerateRichSnippetInput - The input type for the flow.
 * - GenerateRichSnippetOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSchemaData = z.object({
  headline: z.string().describe('The headline of the article.'),
  authorName: z.string().describe('The name of the article\'s author.'),
  datePublished: z.string().describe('The publication date of the article (YYYY-MM-DD format).'),
  imageUrl: z.string().url().optional().describe('The URL of a representative image for the article.'),
});

const FaqSchemaData = z.object({
  faqs: z.array(z.object({
    questionName: z.string().describe('The question.'),
    answerText: z.string().describe('The answer to the question.'),
  })).describe('A list of question and answer pairs.'),
});

export const GenerateRichSnippetInputSchema = z.union([
    z.object({ type: z.literal('Article'), data: ArticleSchemaData }),
    z.object({ type: z.literal('FAQ'), data: FaqSchemaData }),
]);
export type GenerateRichSnippetInput = z.infer<typeof GenerateRichSnippetInputSchema>;


export const GenerateRichSnippetOutputSchema = z.object({
  jsonLdScript: z.string().describe('The generated JSON-LD script tag as a string of HTML.'),
});
export type GenerateRichSnippetOutput = z.infer<typeof GenerateRichSnippetOutputSchema>;


export async function generateRichSnippet(input: GenerateRichSnippetInput): Promise<GenerateRichSnippetOutput> {
  return generateRichSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRichSnippetPrompt',
  input: {schema: z.object({
    type: z.enum(['Article', 'FAQ']),
    data: z.string().describe('The stringified JSON of the input data for the specified type.'),
  })},
  output: {schema: GenerateRichSnippetOutputSchema},
  prompt: `You are an expert in technical SEO and structured data. Your task is to generate a valid JSON-LD script tag based on the provided schema type and data.

  **Instructions:**
  1.  Identify the schema type: {{{type}}}.
  2.  Parse the provided data JSON string.
  3.  Construct the JSON-LD object with the correct \`@context\` and \`@type\`.
  4.  For **Article** type:
      - Set \`@type\` to "Article".
      - Map the input fields: \`headline\`, \`author\` (as a Person object with \`name\`), \`datePublished\`.
      - If \`imageUrl\` is provided, include it in an \`image\` property.
  5.  For **FAQ** type:
      - Set \`@type\` to "FAQPage".
      - Create a \`mainEntity\` array. Each item in the array should be a Question object with \`@type\`: "Question", \`name\`: (the question), and \`acceptedAnswer\`: (an Answer object with \`@type\`: "Answer" and \`text\`: (the answer)).
  6.  Wrap the final JSON-LD object in a \`<script type="application/ld+json">\` tag.
  7.  Ensure the JSON is properly formatted and the final output is a single string containing the complete, valid HTML script tag.

  **Schema Type:** {{{type}}}
  **Data JSON:**
  \`\`\`json
  {{{data}}}
  \`\`\`

  Generate the JSON-LD script tag now.
  `,
});


const generateRichSnippetFlow = ai.defineFlow(
  {
    name: 'generateRichSnippetFlow',
    inputSchema: GenerateRichSnippetInputSchema,
    outputSchema: GenerateRichSnippetOutputSchema,
  },
  async input => {
    const {output} = await prompt({
        type: input.type,
        data: JSON.stringify(input.data),
    });
    return output!;
  }
);
