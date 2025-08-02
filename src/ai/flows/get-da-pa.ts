
'use server';
/**
 * @fileOverview A flow to get the Domain Trust Rank and Page Trust Rank of a URL using the Serpstat API.
 *
 * - getDaPa - The main function to run the check.
 * - GetDaPaInput - The input type for the flow.
 * - GetDaPaOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetDaPaInputSchema = z.object({
  url: z.string().url().describe('The URL to check the metrics for.'),
});
export type GetDaPaInput = z.infer<typeof GetDaPaInputSchema>;

const GetDaPaOutputSchema = z.object({
  url: z.string().url(),
  trustRank: z.string().optional(),
  pageRank: z.string().optional(),
  error: z.string().optional(),
});
export type GetDaPaOutput = z.infer<typeof GetDaPaOutputSchema>;


const getSerpstatMetrics = ai.defineTool(
    {
        name: 'getSerpstatMetrics',
        description: 'Fetches domain and page trust ranks from the Serpstat API.',
        inputSchema: GetDaPaInputSchema,
        outputSchema: GetDaPaOutputSchema,
    },
    async ({ url }) => {
        const apiKey = process.env.SERPSTAT_API_KEY;
        if (!apiKey) {
            return { url, error: 'Serpstat API key is not configured in the environment.' };
        }

        try {
            const domain = new URL(url).hostname;
            const apiUrl = `https://api.serpstat.com/v4/domains/info?query=${domain}&token=${apiKey}`;
            
            const response = await fetch(apiUrl);
            if (!response.ok) {
                const errorData = await response.json();
                return { url, error: `Serpstat API error: ${errorData.message || response.statusText}` };
            }

            const data = await response.json();
            
            if (data.status_code !== 200) {
                 return { url, error: `Serpstat API returned an error: ${data.status_msg}` };
            }

            const result = data.result?.data?.[0];

            if (!result) {
                 return { url, error: 'No data returned from Serpstat for this domain.' };
            }

            return {
                url,
                trustRank: result.trust_rank?.toString() ?? 'N/A',
                pageRank: result.page_rank?.toString() ?? 'N/A',
            };
        } catch (e: any) {
            console.error('Serpstat API call failed:', e);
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
    return await getSerpstatMetrics({ url });
  }
);
