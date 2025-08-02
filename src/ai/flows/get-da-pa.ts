
'use server';
/**
 * @fileOverview A flow to get the Domain Authority and Page Authority of a URL using the RapidAPI service.
 *
 * - getDaPa - The main function to run the check.
 * - GetDaPaInput - The input type for the flow.
 * - GetDaPaOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';

const GetDaPaInputSchema = z.object({
  url: z.string().url().describe('The URL to check the metrics for.'),
});
export type GetDaPaInput = z.infer<typeof GetDaPaInputSchema>;

const GetDaPaOutputSchema = z.object({
  url: z.string().url(),
  domainAuthority: z.number().optional(),
  pageAuthority: z.number().optional(),
  spamScore: z.number().optional(),
  error: z.string().optional(),
});
export type GetDaPaOutput = z.infer<typeof GetDaPaOutputSchema>;


const getRapidApiMetrics = ai.defineTool(
    {
        name: 'getRapidApiMetrics',
        description: 'Fetches Domain Authority and Page Authority from the moz-da-pa1 RapidAPI.',
        inputSchema: GetDaPaInputSchema,
        outputSchema: GetDaPaOutputSchema,
    },
    async ({ url }) => {
        const apiKey = process.env.RAPIDAPI_KEY;
        if (!apiKey) {
            return { url, error: 'RapidAPI key is not configured in the environment.' };
        }

        try {
            let domain = new URL(url).hostname;
             // The API expects a root domain, not a subdomain like 'www'
            if (domain.startsWith('www.')) {
                domain = domain.slice(4);
            }

            const options = {
              method: 'POST',
              url: 'https://moz-da-pa1.p.rapidapi.com/v1/getDaPa',
              headers: {
                'x-rapidapi-key': apiKey,
                'x-rapidapi-host': 'moz-da-pa1.p.rapidapi.com',
                'Content-Type': 'application/json'
              },
              data: { q: domain }
            };
            
            const response = await axios.request(options);
            
            if (response.data && response.data.da !== undefined) {
                return {
                    url,
                    domainAuthority: response.data.da,
                    pageAuthority: response.data.pa,
                    spamScore: response.data.spam_score,
                };
            } else {
                 return { url, error: response.data.message || 'Failed to get data from RapidAPI. The API may have returned an unexpected response.' };
            }

        } catch (e: any) {
            console.error('RapidAPI call failed:', e);
            if (e.response) {
                return { url, error: `RapidAPI error: ${e.response.data?.message || e.response.statusText}` };
            }
            return { url, error: `An unexpected error occurred: ${e.message}` };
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
    return await getRapidApiMetrics({ url });
  }
);
