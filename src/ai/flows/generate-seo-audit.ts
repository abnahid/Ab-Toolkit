'use server';
/**
 * @fileOverview A flow to perform a basic on-page SEO audit.
 *
 * This flow takes a URL, fetches its HTML content, and uses an AI prompt
 * to analyze various on-page SEO factors.
 *
 * - generateSeoAudit - The main function to run the audit.
 * - GenerateSeoAuditInput - The input type for the flow.
 * - GenerateSeoAuditOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';
import fetch from 'node-fetch';
import {
    GenerateSeoAuditInputSchema,
    GenerateSeoAuditOutputSchema,
    type GenerateSeoAuditInput,
    type GenerateSeoAuditOutput,
} from '@/ai/schemas/generate-seo-audit-schemas';


const getPageHtmlForAudit = ai.defineTool(
    {
        name: 'getPageHtmlForAudit',
        description: 'Fetches the full HTML content of a given URL for an SEO audit.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: z.object({
            html: z.string().optional(),
            error: z.string().optional(),
        }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'ABToolKit-SEO-Auditor/1.0' } });
            if (!response.ok) {
                return { error: `Failed to fetch page with status: ${response.status} ${response.statusText}` };
            }
            const html = await response.text();
            return { html };
        } catch (e: any) {
            return { error: `Failed to fetch page: ${e.message}` };
        }
    }
);


const prompt = ai.definePrompt({
    name: 'seoAuditPrompt',
    input: { schema: z.object({ htmlContent: z.string(), url: z.string().url() }) },
    output: { schema: GenerateSeoAuditOutputSchema },
    prompt: `You are a world-class SEO expert. Your task is to perform a mini on-page SEO audit based on the provided HTML content.

    **Instructions:**
    1.  **On-Page Basics:**
        -   **Title Tag:** Find the \`<title>\` tag. Get its content and character length. Status is 'good' if length is 15-60, 'average' if 1-14 or 61-70, 'bad' otherwise or if missing.
        -   **Meta Description:** Find \`<meta name="description">\`. Get its content and character length. Status is 'good' if length is 50-160, 'average' if 1-49 or 161-170, 'bad' otherwise or if missing.

    2.  **Content Analysis:**
        -   **H1 Tag:** Count the number of \`<h1>\` tags. Status is 'good' if there is exactly 1, 'bad' otherwise. Extract the content of all H1 tags.
        -   **H2 Tags:** Count the number of \`<h2>\` tags. Status is 'good' if there are 1 or more, 'bad' if 0.
        -   **Word Count:** Estimate the total word count of the visible text in the \`<body>\`.

    3.  **Image Analysis:**
        -   **Missing Alt Tags:** Count the total number of \`<img>\` tags and how many are missing an \`alt\` attribute. Status is 'good' if 0 are missing, 'average' if 1-5 are missing, 'bad' if more than 5 are missing.

    4.  **Link Analysis:**
        -   **Internal/External Links:** Count the number of internal links (links to the same domain as {{{url}}}) and external links (links to other domains).

    5.  **Final Output:**
        -   Compile all this information into a single, valid JSON object matching the defined output schema. Do not include an 'error' field if the analysis is successful.

    **URL being analyzed:** {{{url}}}
    **HTML Content:**
    \`\`\`html
    {{{htmlContent}}}
    \`\`\`
    `,
});


export async function generateSeoAudit(input: GenerateSeoAuditInput): Promise<GenerateSeoAuditOutput> {
  return generateSeoAuditFlow(input);
}


const generateSeoAuditFlow = ai.defineFlow(
  {
    name: 'generateSeoAuditFlow',
    inputSchema: GenerateSeoAuditInputSchema,
    outputSchema: GenerateSeoAuditOutputSchema,
  },
  async ({ url }) => {
    // 1. Get the HTML of the page.
    const { html, error } = await getPageHtmlForAudit({ url });
    if (error || !html) {
      return {
        error: error || 'Could not retrieve HTML from the URL.',
      };
    }

    // 2. Use the LLM to perform the audit.
    const { output } = await ai.generate({
      prompt: prompt.template,
      input: { htmlContent: html, url },
      model: googleAI.model('gemini-1.5-flash'),
      output: {
        schema: prompt.output.schema,
      },
    });
    if (!output) {
        return {
            error: "The AI failed to analyze the page for the SEO audit.",
        };
    }
    
    return output;
  }
);
