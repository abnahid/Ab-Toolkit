'use server';

/**
 * @fileOverview Generates a robots.txt file content.
 *
 * This flow takes a list of rules and an optional sitemap URL to generate
 * a valid robots.txt file.
 *
 * - generateRobotsTxt - The main function to generate the robots.txt content.
 * - GenerateRobotsTxtInput - The input type for the flow.
 * - GenerateRobotsTxtOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const RuleSchema = z.object({
  userAgent: z.string().describe('The user-agent to apply the rule to (e.g., *, Googlebot).'),
  disallow: z.array(z.string()).describe('A list of paths to disallow for this user-agent.'),
  allow: z.array(z.string()).describe('A list of paths to allow for this user-agent.'),
});

const GenerateRobotsTxtInputSchema = z.object({
  rules: z.array(RuleSchema).describe('A list of rules to apply.'),
  sitemapUrl: z.string().optional().describe('The full URL of the sitemap.'),
});
export type GenerateRobotsTxtInput = z.infer<typeof GenerateRobotsTxtInputSchema>;

const GenerateRobotsTxtOutputSchema = z.object({
  robotsTxtContent: z.string().describe('The generated content of the robots.txt file.'),
});
export type GenerateRobotsTxtOutput = z.infer<typeof GenerateRobotsTxtOutputSchema>;


export async function generateRobotsTxt(input: GenerateRobotsTxtInput): Promise<GenerateRobotsTxtOutput> {
  return generateRobotsTxtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRobotsTxtPrompt',
  input: {schema: z.object({
    rules: z.string().describe('The stringified JSON of the rules to apply.'),
    sitemapUrl: z.string().optional().describe('The full URL of the sitemap.'),
  })},
  output: {schema: GenerateRobotsTxtOutputSchema},
  prompt: `You are a technical SEO expert. Your task is to generate a valid robots.txt file based on the provided rules.

  **Instructions:**

  1.  Parse the JSON string of rules.
  2.  For each rule object in the parsed JSON, create a User-agent entry.
  3.  For each path in the 'disallow' array for a rule, add a 'Disallow:' line.
  4.  For each path in the 'allow' array for a rule, add an 'Allow:' line.
  5.  If a sitemap URL is provided and it's not empty, add it at the end of the file in the format 'Sitemap: <url>'.
  6.  Ensure the generated content follows the robots.txt standard. Do not add any extra commentary or markdown formatting. Only output the raw text for the robots.txt file.

  **Inputs:**
  *   **Rules (JSON String):** {{{rules}}}
  *   **Sitemap URL:** {{{sitemapUrl}}}

  Generate the robots.txt file content now.
  `,
});


const generateRobotsTxtFlow = ai.defineFlow(
  {
    name: 'generateRobotsTxtFlow',
    inputSchema: GenerateRobotsTxtInputSchema,
    outputSchema: GenerateRobotsTxtOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
        prompt: prompt.template,
        input: {
            rules: JSON.stringify(input.rules),
            sitemapUrl: input.sitemapUrl,
        },
        model: googleAI.model('gemini-1.5-flash'),
        output: {
            schema: prompt.output.schema,
        },
    });
    return output!;
  }
);
