
'use server';

/**
 * @fileOverview Get Domain Authority (DA), Page Authority (PA), and Spam Score via Moz API on RapidAPI.
 */

import { z } from 'genkit';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config(); // Load .env variables

// Define the input schema
const GetDaPaInputSchema = z.object({
  url: z.string().url().describe('The URL to check metrics for.'),
});
export type GetDaPaInput = z.infer<typeof GetDaPaInputSchema>;

// Define the output schema
const GetDaPaOutputSchema = z.object({
  url: z.string().url(),
  domainAuthority: z.number().optional(),
  pageAuthority: z.number().optional(),
  spamScore: z.number().optional(),
  error: z.string().optional(),
});
export type GetDaPaOutput = z.infer<typeof GetDaPaOutputSchema>;

// Main function to fetch metrics from RapidAPI
export async function getDaPa(input: GetDaPaInput): Promise<GetDaPaOutput> {
  const apiKey = process.env.RAPIDAPI_KEY;

  if (!apiKey) {
    return {
      url: input.url,
      error: 'RapidAPI key not found. Make sure RAPIDAPI_KEY is set in .env file.',
    };
  }

  try {
    // Extract the root domain (e.g., remove www.)
    let domain = new URL(input.url).hostname;
    if (domain.startsWith('www.')) {
      domain = domain.slice(4);
    }

    const options = {
      method: 'POST',
      url: 'https://moz-da-pa1.p.rapidapi.com/v1/getDaPa',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': 'moz-da-pa1.p.rapidapi.com',
        'Content-Type': 'application/json',
      },
      data: { q: domain },
    };

    const response = await axios.request(options);

    if (response.data && response.data.domain_authority !== undefined) {
      return {
        url: input.url,
        domainAuthority: response.data.domain_authority,
        pageAuthority: response.data.page_authority,
        spamScore: response.data.spam_score,
      };
    } else {
      let errorMessage = 'Unexpected response from the API.';
      if (response.data) {
        errorMessage = `The API returned an unexpected response format. Details: ${JSON.stringify(response.data)}`;
      }
       return {
        url: input.url,
        error: response.data?.message || errorMessage,
      };
    }
  } catch (e: any) {
    console.error('RapidAPI error:', e);
    if (e.response) {
      return {
        url: input.url,
        error: `RapidAPI error: ${e.response.data?.message || e.response.statusText}`,
      };
    }
    return {
      url: input.url,
      error: `Unexpected error: ${e.message}`,
    };
  }
}
