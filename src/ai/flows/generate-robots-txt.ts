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
  input: {schema: GenerateRobotsTxtInputSchema},
  output: {schema: GenerateRobotsTxtOutputSchema},
  prompt: `You are a technical SEO expert. Your task is to generate a valid robots.txt file based on the provided rules.

  **Instructions:**

  1.  For each rule provided, create a User-agent entry.
  2.  For each path in the 'disallow' array for a rule, add a 'Disallow:' line.
  3.  For each path in the 'allow' array for a rule, add an 'Allow:' line.
  4.  If a sitemap URL is provided and it's not empty, add it at the end of the file in the format 'Sitemap: <url>'.
  5.  Ensure the generated content follows the robots.txt standard. Do not add any extra commentary.

  **Inputs:**
  *   **Rules:** {{{jsonStringify rules}}}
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
    const {output} = await prompt(input);
    return output!;
  }
);
