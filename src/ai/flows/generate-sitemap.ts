'use server';

/**
 * @fileOverview Generates an XML sitemap.
 *
 * This flow takes a list of URLs, their last modification dates, change frequencies,
 * and priorities to generate a valid XML sitemap.
 *
 * - generateSitemap - The main function to generate the sitemap content.
 * - GenerateSitemapInput - The input type for the flow.
 * - GenerateSitemapOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const SitemapUrlSchema = z.object({
  loc: z.string().url().describe('The URL of the page.'),
  lastmod: z.string().optional().describe('The date of last modification (YYYY-MM-DD).'),
  changefreq: z.enum(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']).optional().describe('How frequently the page is likely to change.'),
  priority: z.number().min(0).max(1).optional().describe('The priority of this URL relative to other URLs on your site (0.0 to 1.0).'),
});

const GenerateSitemapInputSchema = z.object({
  urls: z.array(SitemapUrlSchema).describe('A list of URL objects to include in the sitemap.'),
});
export type GenerateSitemapInput = z.infer<typeof GenerateSitemapInputSchema>;

const GenerateSitemapOutputSchema = z.object({
  sitemapContent: z.string().describe('The generated XML content of the sitemap.'),
});
export type GenerateSitemapOutput = z.infer<typeof GenerateSitemapOutputSchema>;


export async function generateSitemap(input: GenerateSitemapInput): Promise<GenerateSitemapOutput> {
  return generateSitemapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSitemapPrompt',
  input: {schema: z.object({
    urls: z.string().describe('The stringified JSON of the URLs to include in the sitemap.'),
  })},
  output: {schema: GenerateSitemapOutputSchema},
  prompt: `You are an expert in technical SEO. Your task is to generate a valid XML sitemap based on the provided list of URLs and their metadata.

  **Instructions:**

  1.  Parse the provided JSON string of URL objects.
  2.  Create a valid XML sitemap document with the correct header (<?xml version="1.0" encoding="UTF-8"?>) and <urlset> root element with the required xmlns attribute.
  3.  For each URL object, create a <url> entry.
  4.  Each <url> entry must contain a <loc> tag with the URL.
  5.  If 'lastmod' is provided, include a <lastmod> tag.
  6.  If 'changefreq' is provided, include a <changefreq> tag.
  7.  If 'priority' is provided, include a <priority> tag.
  8.  The final output should be only the raw XML content. Do not include any commentary, explanations, or markdown formatting.

  **Input (JSON String of URLs):**
  {{{urls}}}

  Generate the XML sitemap content now.
  `,
});


const generateSitemapFlow = ai.defineFlow(
  {
    name: 'generateSitemapFlow',
    inputSchema: GenerateSitemapInputSchema,
    outputSchema: GenerateSitemapOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
        prompt: prompt.template,
        input: {
            urls: JSON.stringify(input.urls),
        },
        model: googleAI.model('gemini-1.5-flash'),
        output: {
            schema: prompt.output.schema,
        },
    });
    return output!;
  }
);
