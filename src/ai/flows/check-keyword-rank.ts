
'use server';
/**
 * @fileOverview A flow to check the keyword rank for a domain on Google, Yahoo, and Bing.
 *
 * - checkKeywordRank - The main function to run the rank check.
 * - CheckKeywordRankInput - The input type for the flow.
 * - CheckKeywordRankOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';

const CheckKeywordRankInputSchema = z.object({
  domain: z.string().describe('The domain to check the rank for (e.g., example.com).'),
  keyword: z.string().describe('The keyword to check the rank for.'),
});
export type CheckKeywordRankInput = z.infer<typeof CheckKeywordRankInputSchema>;

const RankInfoSchema = z.object({
    rank: z.number().optional().describe("The ranking position."),
    url: z.string().url().optional().describe("The ranking URL."),
});

const CheckKeywordRankOutputSchema = z.object({
  domain: z.string(),
  keyword: z.string(),
  google: RankInfoSchema.optional(),
  yahoo: RankInfoSchema.optional(),
  bing: RankInfoSchema.optional(),
  error: z.string().optional(),
});
export type CheckKeywordRankOutput = z.infer<typeof CheckKeywordRankOutputSchema>;


const performRankCheck = ai.defineTool(
    {
        name: 'performRankCheck',
        description: 'Fetches keyword rankings for a given domain and keyword using the keyword-rank-checker-in-google-yahoo-bing on RapidAPI.',
        inputSchema: CheckKeywordRankInputSchema,
        outputSchema: CheckKeywordRankOutputSchema,
    },
    async ({ domain, keyword }) => {
        const apiKey = process.env.RAPIDAPI_KEY;
        if (!apiKey) {
            return { domain, keyword, error: 'RapidAPI key is not configured.' };
        }

        try {
            // Clean the domain to ensure it's a root domain.
            let domainToCheck = domain.trim();
            if (domainToCheck.startsWith('http')) {
                try {
                    domainToCheck = new URL(domainToCheck).hostname;
                } catch (e) {
                    // Ignore if URL parsing fails, proceed with original value.
                }
            }
            if (domainToCheck.startsWith('www.')) {
                domainToCheck = domainToCheck.slice(4);
            }

            const options = {
              method: 'GET',
              url: 'https://keyword-rank-checker-in-google-yahoo-bing.p.rapidapi.com/data',
              params: { domain: domainToCheck, keyword },
              headers: {
                'x-rapidapi-key': apiKey,
                'x-rapidapi-host': 'keyword-rank-checker-in-google-yahoo-bing.p.rapidapi.com'
              }
            };
            
            const response = await axios.request(options);
            
            // The API response is inconsistent. We check for the presence of the search engine
            // keys directly instead of relying on a success message.
            if (response.data && (response.data.Google || response.data.Yahoo || response.data.Bing)) {
                 return {
                    domain,
                    keyword,
                    google: response.data.Google,
                    yahoo: response.data.Yahoo,
                    bing: response.data.Bing,
                 };
            } else {
                 return { domain, keyword, error: response.data.message || 'No ranking data found or API returned an unexpected format.' };
            }

        } catch (e: any) {
            console.error('RapidAPI call failed:', e);
            if (e.response) {
                return { domain, keyword, error: `RapidAPI error: ${e.response.data?.message || e.response.statusText}` };
            }
            return { domain, keyword, error: `An unexpected error occurred: ${e.message}` };
        }
    }
);


export async function checkKeywordRank(input: CheckKeywordRankInput): Promise<CheckKeywordRankOutput> {
  return checkKeywordRankFlow(input);
}


const checkKeywordRankFlow = ai.defineFlow(
  {
    name: 'checkKeywordRankFlow',
    inputSchema: CheckKeywordRankInputSchema,
    outputSchema: CheckKeywordRankOutputSchema,
  },
  async ( input ) => {
    return await performRankCheck(input);
  }
);
