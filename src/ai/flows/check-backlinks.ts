
'use server';
/**
 * @fileOverview A flow to check for backlinks of a domain using the best-backlink-checker-api.
 *
 * - checkBacklinks - The main function to run the backlink check.
 * - CheckBacklinksInput - The input type for the flow.
 * - CheckBacklinksOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';
import {
    CheckBacklinksInputSchema,
    CheckBacklinksOutputSchema,
    type CheckBacklinksInput,
    type CheckBacklinksOutput,
} from '@/ai/schemas/check-backlinks-schemas';

const getBacklinks = ai.defineTool(
    {
        name: 'getBacklinks',
        description: 'Fetches backlinks for a given domain using the best-backlink-checker-api on RapidAPI.',
        inputSchema: CheckBacklinksInputSchema,
        outputSchema: CheckBacklinksOutputSchema,
    },
    async ({ domain }) => {
        const apiKey = process.env.RAPIDAPI_KEY;
        if (!apiKey) {
            return { domain, backlinks: [], error: 'RapidAPI key is not configured.' };
        }

        try {
            const options = {
              method: 'GET',
              url: 'https://best-backlink-checker-api.p.rapidapi.com/excatbacklinks_noneng.php',
              params: { domain },
              headers: {
                'x-rapidapi-key': apiKey,
                'x-rapidapi-host': 'best-backlink-checker-api.p.rapidapi.com'
              }
            };
            
            const response = await axios.request(options);
            
            // The API sometimes returns a string error instead of a JSON array.
            if (typeof response.data === 'string') {
                 return { domain, backlinks: [], error: `API returned a message: ${response.data}` };
            }

            if (response.data && Array.isArray(response.data)) {
                 const backlinks = response.data.map((link: any) => ({
                    sourceUrl: link['Source URL'],
                    anchorText: link['Anchor Text'],
                    linkInfluenceScore: 'N/A', // This API does not provide LIS
                    dateFound: 'N/A', // This API does not provide date
                }));

                return {
                    domain,
                    backlinks,
                };
            } else {
                 return { domain, backlinks: [], error: 'No backlinks found or API returned an unexpected format.' };
            }

        } catch (e: any) {
            console.error('RapidAPI call failed:', e);
            if (e.response) {
                return { domain, backlinks: [], error: `RapidAPI error: ${e.response.data?.message || e.response.statusText}` };
            }
            return { domain, backlinks: [], error: `An unexpected error occurred: ${e.message}` };
        }
    }
);


export async function checkBacklinks(input: CheckBacklinksInput): Promise<CheckBacklinksOutput> {
  return checkBacklinksFlow(input);
}


const checkBacklinksFlow = ai.defineFlow(
  {
    name: 'checkBacklinksFlow',
    inputSchema: CheckBacklinksInputSchema,
    outputSchema: CheckBacklinksOutputSchema,
  },
  async ( input ) => {
    return await getBacklinks(input);
  }
);
