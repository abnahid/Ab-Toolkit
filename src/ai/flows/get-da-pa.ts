
'use server';
/**
 * @fileOverview A flow to get the Domain Authority (DA) and Page Authority (PA) of a URL.
 *
 * This flow uses a tool to scrape a third-party website (SmallSEOTools) to retrieve
 * SEO metrics for a given URL. This method is for educational purposes and may be
 * unreliable if the source website changes its layout.
 *
 * - getDaPa - The main function to run the check.
 * - GetDaPaInput - The input type for the flow.
 * - GetDaPaOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';
import * as cheerio from 'cheerio';

const GetDaPaInputSchema = z.object({
  url: z.string().url().describe('The URL to check the DA/PA for.'),
});
export type GetDaPaInput = z.infer<typeof GetDaPaInputSchema>;

const GetDaPaOutputSchema = z.object({
  url: z.string().url(),
  domainAuthority: z.string().optional(),
  pageAuthority: z.string().optional(),
  spamScore: z.string().optional(),
  error: z.string().optional(),
});
export type GetDaPaOutput = z.infer<typeof GetDaPaOutputSchema>;

const scrapeDaPa = ai.defineTool(
    {
        name: 'scrapeDaPa',
        description: 'Scrapes SmallSEOTools to get DA, PA, and Spam Score for a given URL.',
        inputSchema: GetDaPaInputSchema,
        outputSchema: GetDaPaOutputSchema,
    },
    async ({ url }) => {
        try {
            const encodedUrl = encodeURIComponent(url);
            const response = await axios.get(`https://smallseotools.com/domain-authority-checker/?url=${encodedUrl}`, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                }
            });

            const $ = cheerio.load(response.data);
            
            const da = $('#da_score').text().trim();
            const pa = $('#pa_score').text().trim();
            const spamScore = $('#spam_score').text().trim();

            if (!da && !pa) {
                 return { url, error: 'Could not find DA/PA scores on the page. The website layout may have changed.' };
            }

            return {
                url,
                domainAuthority: da || 'N/A',
                pageAuthority: pa || 'N/A',
                spamScore: spamScore || 'N/A',
            };
        } catch (e: any) {
            console.error('Scraping failed:', e);
            if (e.response) {
                return { url, error: `Failed to fetch the checker page. Status: ${e.response.status}` };
            }
            return { url, error: `An error occurred while trying to scrape the results: ${e.message}` };
        }
    }
);

export async function getDaPa(input: GetDaPaInput): Promise<GetDaPaOutput> {
  return getDaPaFlow(input);
}

const getDaPaFlow = ai.defineFlow(
  {
    name: 'getDaPaFlow',
    inputSchema: GetDaPaInputSchema,
    outputSchema: GetDaPaOutputSchema,
  },
  async ({ url }) => {
    // This flow directly calls the scraping tool.
    // An AI prompt is not necessary as the tool handles all the logic.
    return await scrapeDaPa({ url });
  }
);
