'use server';

/**
 * @fileOverview A flow to determine the age of a-domain.
 *
 * This flow takes a domain name, uses a tool to perform a WHOIS lookup,
 * and then uses an AI prompt to calculate the domain's age from the
 * creation date found in the WHOIS data.
 *
 * - getDomainAge - The main function to calculate the domain age.
 * - GetDomainAgeInput - The input type for the flow.
 * - GetDomainAgeOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';

const GetDomainAgeInputSchema = z.object({
  domain: z.string().describe('The domain name to check (e.g., example.com).'),
});
export type GetDomainAgeInput = z.infer<typeof GetDomainAgeInputSchema>;

const GetDomainAgeOutputSchema = z.object({
  domain: z.string().describe('The domain that was checked.'),
  creationDate: z.string().optional().describe("The creation date of the domain (e.g., '2022-07-26T18:00:00.000Z')."),
  age: z.string().optional().describe("The calculated age of the domain in a human-readable format (e.g., '2 years, 3 months, 15 days')."),
  error: z.string().optional().describe('Any error message if the lookup failed.'),
});
export type GetDomainAgeOutput = z.infer<typeof GetDomainAgeOutputSchema>;


const getWhoisData = ai.defineTool(
    {
      name: 'getWhoisData',
      description: 'Performs a lookup for a given domain using the API-Ninjas service to find its registration data, including the creation date.',
      inputSchema: z.object({
        domain: z.string().describe('The domain name to perform the lookup on.'),
      }),
      outputSchema: z.string().describe("The JSON string output from the API-Ninjas domain lookup."),
    },
    async ({ domain }) => {
      try {
        const apiKey = process.env.API_NINJAS_KEY;
        if (!apiKey) {
            return JSON.stringify({ error: "API key for API-Ninjas is not configured. Please set API_NINJAS_KEY in your environment." });
        }

        const response = await fetch(`https://api.api-ninjas.com/v1/domain?domain=${domain}`, {
            headers: {
                'X-Api-Key': apiKey,
            }
        });

        if (!response.ok) {
            let errorText = `API request failed with status ${response.status}: ${response.statusText}`;
            try {
                // Try to parse the error response as JSON
                const errorData = await response.json();
                if (errorData.message) {
                    errorText = `API request failed with status ${response.status}: ${errorData.message}`;
                } else if (errorData.error) {
                     errorText = `API request failed with status ${response.status}: ${errorData.error}`;
                }
            } catch (e) {
                // If parsing as JSON fails, use the raw text body
                try {
                    errorText = `API request failed with status ${response.status}: ${await response.text()}`;
                } catch (textError) {
                    // Fallback if reading text also fails
                    errorText = `API request failed with status ${response.status}: ${response.statusText}`;
                }
            }
            return JSON.stringify({ error: errorText, status: response.status });
        }

        const result = await response.json();
        // The API returns an array, we'll take the first result if it exists.
        return JSON.stringify(result);

      } catch (e: any) {
        console.error("API-Ninjas domain lookup failed:", e);
        return JSON.stringify({ error: `An unexpected error occurred during the domain lookup for domain '${domain}'.` });
      }
    }
);


const prompt = ai.definePrompt({
    name: 'calculateDomainAgePrompt',
    input: { schema: z.object({ whoisData: z.string(), domain: z.string() }) },
    output: { schema: GetDomainAgeOutputSchema },
    tools: [getWhoisData],
    prompt: `You are a domain information specialist. Your task is to analyze the provided domain lookup JSON data for the domain '{{{domain}}}' and determine its age.

    **Domain Lookup JSON Data:**
    \`\`\`json
    {{{whoisData}}}
    \`\`\`

    **Instructions:**
    1.  Carefully parse the JSON data to find the domain's creation date. Look for the "creation_date" or "Creation Date" key. The date might be a timestamp or a string.
    2.  Extract the creation date.
    3.  Calculate the age of the domain from the creation date to today's date.
    4.  Format the age into a human-readable string (e.g., "X years, Y months, Z days").
    5.  If the JSON data contains an error message, or you cannot find a creation date, set an appropriate error message in the output.
    6.  Return the domain name, the found creation date, the calculated age, and any error if applicable.
    `,
});


export async function getDomainAge(input: GetDomainAgeInput): Promise<GetDomainAgeOutput> {
  return getDomainAgeFlow(input);
}


const getDomainAgeFlow = ai.defineFlow(
  {
    name: 'getDomainAgeFlow',
    inputSchema: GetDomainAgeInputSchema,
    outputSchema: GetDomainAgeOutputSchema,
  },
  async ({ domain }) => {
    // 1. Use the tool to get the raw WHOIS data
    const whoisData = await getWhoisData({ domain });
    
    // Check for tool-level errors before passing to the prompt
    try {
        const parsedData = JSON.parse(whoisData);
        if (parsedData.status === 502) {
             return {
                domain,
                error: "The domain age service (API-Ninjas) is temporarily unavailable (502 Bad Gateway). This is an external issue. Please try again in a few minutes.",
            };
        }
        if (parsedData.error) {
             return {
                domain,
                error: parsedData.error,
            };
        }
         // The API returns an array of results. If it's empty, there's no data.
        if (Array.isArray(parsedData) && parsedData.length === 0) {
            return {
                domain,
                error: `No WHOIS data could be found for the domain '${domain}'. It may be a newly registered or invalid domain.`,
            }
        }
    } catch(e) {
        // If it's not valid JSON, it's likely an error message string from the tool.
        return {
            domain,
            error: whoisData,
        }
    }
    
    // 2. Pass the data to the LLM to parse and calculate the age
    const { output } = await ai.generate({
      prompt: prompt.template,
      input: { whoisData, domain },
      model: googleAI.model('gemini-1.5-flash'),
      output: {
        schema: prompt.output.schema,
      },
    });

    if (!output) {
      return {
        domain,
        error: 'The AI model did not return a valid output. Please try again.',
      };
    }
    return output;
  }
);
