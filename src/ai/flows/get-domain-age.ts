'use server';

/**
 * @fileOverview A flow to determine the age of a domain.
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
import { z } from 'genkit';
import whois from 'whois';
import { promisify } from 'util';

const whoisLookup = promisify(whois.lookup);

const GetDomainAgeInputSchema = z.object({
  domain: z.string().describe('The domain name to check (e.g., example.com).'),
});
export type GetDomainAgeInput = z.infer<typeof GetDomainAgeInputSchema>;

const GetDomainAgeOutputSchema = z.object({
  domain: z.string().describe('The domain that was checked.'),
  creationDate: z.string().describe("The creation date of the domain (e.g., '2022-07-26T18:00:00.000Z')."),
  age: z.string().describe("The calculated age of the domain in a human-readable format (e.g., '2 years, 3 months, 15 days')."),
  error: z.string().optional().describe('Any error message if the lookup failed.'),
});
export type GetDomainAgeOutput = z.infer<typeof GetDomainAgeOutputSchema>;


const getWhoisData = ai.defineTool(
    {
      name: 'getWhoisData',
      description: 'Performs a WHOIS lookup for a given domain to find its registration data, including the creation date.',
      inputSchema: z.object({
        domain: z.string().describe('The domain name to perform the WHOIS lookup on.'),
      }),
      outputSchema: z.string().describe("The raw text output from the WHOIS lookup."),
    },
    async ({ domain }) => {
      try {
        const result = await whoisLookup(domain);
        return result;
      } catch (e: any) {
        console.error("WHOIS lookup failed:", e);
        // Return a string that indicates an error. The LLM can then interpret this.
        return `Error: WHOIS lookup failed for domain '${domain}'. It may not be a valid or registered domain.`;
      }
    }
);


const prompt = ai.definePrompt({
    name: 'calculateDomainAgePrompt',
    input: { schema: z.object({ whoisData: z.string(), domain: z.string() }) },
    output: { schema: GetDomainAgeOutputSchema },
    tools: [getWhoisData],
    prompt: `You are a domain information specialist. Your task is to analyze the provided WHOIS data for the domain '{{{domain}}}' and determine its age.

    **WHOIS Data:**
    \`\`\`
    {{{whoisData}}}
    \`\`\`

    **Instructions:**
    1.  Carefully parse the WHOIS data to find the domain's creation date. Look for keywords like "Creation Date", "Registered on", "Created On", or similar.
    2.  Extract the creation date.
    3.  Calculate the age of the domain from the creation date to today's date.
    4.  Format the age into a human-readable string (e.g., "X years, Y months, Z days").
    5.  If the WHOIS data indicates an error or you cannot find a creation date, set an appropriate error message in the output.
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

    // 2. If the tool returned an error string, handle it immediately
    if (whoisData.startsWith('Error:')) {
      return {
        domain,
        creationDate: "N/A",
        age: "N/A",
        error: whoisData,
      };
    }
    
    // 3. Pass the data to the LLM to parse and calculate the age
    const { output } = await prompt({ whoisData, domain });

    if (!output) {
      return {
        domain,
        creationDate: "N/A",
        age: "N/A",
        error: "Failed to parse WHOIS data.",
      }
    }
    return output;
  }
);
