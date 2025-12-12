'use server';
/**
 * @fileOverview Generates Google Rich Snippet (structured data) JSON-LD scripts.
 *
 * This flow takes a specified schema type and the
 * relevant data to construct a valid JSON-LD script tag.
 *
 * - generateRichSnippet - The main function to generate the schema.
 */

import {ai}from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';
import { GenerateRichSnippetInputSchema, GenerateRichSnippetOutputSchema, type GenerateRichSnippetInput, type GenerateRichSnippetOutput } from '@/ai/schemas/generate-rich-snippet-schemas';


export async function generateRichSnippet(input: GenerateRichSnippetInput): Promise<GenerateRichSnippetOutput> {
  return generateRichSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRichSnippetPrompt',
  input: {schema: z.object({
    type: z.enum(['Article', 'FAQ', 'Review', 'Organization', 'Person']),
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
      - Create a \`mainEntity\` array. Each item should be a Question object with \`@type\`: "Question", \`name\`: (the question), and \`acceptedAnswer\`: (an Answer object with \`@type\`: "Answer" and \`text\`: (the answer)).
  6.  For **Review** type:
      - Set \`@type\` to "Review".
      - Map the input fields: \`itemReviewed\` (as a Thing object with \`name\`), \`author\` (as a Person object with \`name\`), \`reviewRating\` (as a Rating object with \`ratingValue\`, \`bestRating\`, \`worstRating\`).
  7.  For **Organization** type:
      - Set \`@type\` to "Organization".
      - Map the input fields: \`name\`, \`url\`, \`logo\`.
      - If address details are provided, create an \`address\` object with \`@type\`: "PostalAddress" and map the fields: \`streetAddress\`, \`addressLocality\`, \`addressRegion\`, \`postalCode\`, \`addressCountry\`.
  8. For **Person** type:
      - Set \`@type\` to "Person".
      - Map the input fields: \`name\`, \`url\`, \`jobTitle\`, \`image\`.
  9.  Wrap the final JSON-LD object in a \`<script type="application/ld+json">\` tag.
  10. Ensure the JSON is properly formatted and the final output is a single string containing the complete, valid HTML script tag.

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
    const {output} = await ai.generate({
        prompt: prompt.template,
        input: {
            type: input.type,
            data: JSON.stringify(input.data),
        },
        model: googleAI.model('gemini-1.5-flash'),
        output: {
            schema: prompt.output.schema,
        },
    });
    return output!;
  }
);
