'use server';

/**
 * @fileOverview Generates Open Graph and Twitter Card meta tags.
 *
 * This flow takes social media metadata and generates the corresponding
 * HTML meta tags for social sharing.
 *
 * - generateOgTags - The main function to generate the tags.
 * - GenerateOgTagsInput - The input type for the flow.
 * - GenerateOgTagsOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateOgTagsInputSchema = z.object({
  title: z.string().describe('The title of the content.'),
  description: z.string().describe('A brief description of the content.'),
  imageUrl: z.string().url().optional().describe('The URL of an image to represent the content.'),
  siteName: z.string().optional().describe('The name of the website.'),
  twitterHandle: z.string().optional().describe('The Twitter handle of the site or creator (e.g., @username).'),
  twitterCardType: z.enum(['summary', 'summary_large_image']).describe('The type of Twitter card to generate.'),
});
export type GenerateOgTagsInput = z.infer<typeof GenerateOgTagsInputSchema>;

const GenerateOgTagsOutputSchema = z.object({
  html: z.string().describe('The generated HTML meta tags.'),
});
export type GenerateOgTagsOutput = z.infer<typeof GenerateOgTagsOutputSchema>;


export async function generateOgTags(input: GenerateOgTagsInput): Promise<GenerateOgTagsOutput> {
  return generateOgTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOgTagsPrompt',
  input: {schema: z.object({
    input: z.string().describe('The stringified JSON of the input data.'),
  })},
  output: {schema: GenerateOgTagsOutputSchema},
  prompt: `You are an expert in technical SEO and social media sharing. Your task is to generate a complete set of Open Graph and Twitter Card HTML meta tags based on the provided JSON data.

  **Instructions:**
  1.  Parse the provided JSON string.
  2.  Generate the following meta tags:
      - \`<meta property="og:title" content="...">\`
      - \`<meta property="og:description" content="...">\`
      - \`<meta property="og:type" content="website">\`
      - If 'siteName' is provided: \`<meta property="og:site_name" content="...">\`
      - If 'imageUrl' is provided: \`<meta property="og:image" content="...">\`
      - \`<meta name="twitter:card" content="...">\` (using 'twitterCardType')
      - \`<meta name="twitter:title" content="...">\`
      - \`<meta name="twitter:description" content="...">\`
      - If 'imageUrl' is provided: \`<meta name="twitter:image" content="...">\`
      - If 'twitterHandle' is provided:
          - \`<meta name="twitter:site" content="...">\`
          - \`<meta name="twitter:creator" content="...">\`
  3. Ensure the output is a single string of valid HTML, with each meta tag on a new line. Do not include any other text, markdown, or explanations.

  **Input JSON:**
  {{{input}}}

  Generate the HTML meta tags now.
  `,
});


const generateOgTagsFlow = ai.defineFlow(
  {
    name: 'generateOgTagsFlow',
    inputSchema: GenerateOgTagsInputSchema,
    outputSchema: GenerateOgTagsOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
        prompt: prompt.template,
        input: {
            input: JSON.stringify(input),
        },
        model: googleAI.model('gemini-1.5-flash'),
        output: {
            schema: prompt.output.schema,
        },
    });
    return output!;
  }
);
