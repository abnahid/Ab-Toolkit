'use server';
/**
 * @fileOverview A flow to check for broken links on a single web page.
 *
 * This flow takes a URL, uses a tool to fetch its HTML content, and then uses an AI
 * prompt to extract all the links. It then uses another tool to check the HTTP
 * status of each extracted link.
 *
 * - checkLinksOnPage - The main function to run the link check.
 * - CheckLinksOnPageInput - The input type for the flow.
 * - CheckLinksOnPageOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';
import fetch from 'node-fetch';

export const LinkStatusSchema = z.object({
    url: z.string().url().describe('The URL of the link that was checked.'),
    status: z.number().describe('The HTTP status code of the response.'),
    statusText: z.string().describe('The status text of the response (e.g., "OK", "Not Found").'),
});
export type LinkStatus = z.infer<typeof LinkStatusSchema>;

export const CheckLinksOnPageInputSchema = z.object({
  url: z.string().url().describe('The URL of the page to scan for broken links.'),
});
export type CheckLinksOnPageInput = z.infer<typeof CheckLinksOnPageInputSchema>;

export const CheckLinksOnPageOutputSchema = z.object({
  scannedUrl: z.string().url().describe('The URL that was scanned.'),
  links: z.array(LinkStatusSchema).describe('A list of all links found on the page and their status.'),
  error: z.string().optional().describe('Any error message if the scan failed.'),
});
export type CheckLinksOnPageOutput = z.infer<typeof CheckLinksOnPageOutputSchema>;


const getPageHtml = ai.defineTool(
    {
        name: 'getPageHtml',
        description: 'Fetches the full HTML content of a given URL.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: z.object({
            html: z.string().optional(),
            error: z.string().optional(),
        }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'ABToolKit-Link-Checker/1.0' } });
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


const checkLinkStatus = ai.defineTool(
    {
        name: 'checkLinkStatus',
        description: 'Checks the HTTP status of a single URL. It makes a HEAD request to be efficient.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: LinkStatusSchema,
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': 'ABToolKit-Link-Checker/1.0' } });
            return {
                url,
                status: response.status,
                statusText: response.statusText,
            };
        } catch (e: any) {
            // This often happens for CORS errors or network failures, not a 404.
            return {
                url,
                status: 0,
                statusText: 'Check Failed',
            };
        }
    }
);


const prompt = ai.definePrompt({
    name: 'linkExtractorPrompt',
    input: { schema: z.object({ htmlContent: z.string(), baseUrl: z.string().url() }) },
    output: { schema: z.object({ links: z.array(z.string().url()) }) },
    prompt: `You are an expert at parsing HTML. Your task is to extract all unique hyperlink URLs (href attributes from <a> tags) from the provided HTML content.

    **Instructions:**
    1.  Parse the HTML content.
    2.  Find every \`<a>\` tag and get its \`href\` attribute.
    3.  Convert all relative URLs to absolute URLs using the provided base URL: {{{baseUrl}}}. For example, if the base URL is 'https://example.com' and you find an href='/about', the absolute URL is 'https://example.com/about'.
    4.  Ignore anchor links (e.g., '#section'), mailto links, and tel links.
    5.  Return a unique list of absolute URLs. Do not include duplicates.

    **HTML Content:**
    \`\`\`html
    {{{htmlContent}}}
    \`\`\`
    `,
});


export async function checkLinksOnPage(input: CheckLinksOnPageInput): Promise<CheckLinksOnPageOutput> {
  return checkLinksOnPageFlow(input);
}


const checkLinksOnPageFlow = ai.defineFlow(
  {
    name: 'checkLinksOnPageFlow',
    inputSchema: CheckLinksOnPageInputSchema,
    outputSchema: CheckLinksOnPageOutputSchema,
  },
  async ({ url }) => {
    // 1. Get the HTML of the page.
    const { html, error } = await getPageHtml({ url });
    if (error || !html) {
      return {
        scannedUrl: url,
        links: [],
        error: error || 'Could not retrieve HTML from the URL.',
      };
    }

    // 2. Use the LLM to extract all links from the HTML.
    const { output } = await ai.generate({
        prompt: prompt.template,
        input: { htmlContent: html, baseUrl: url },
        model: googleAI.model('gemini-1.5-flash'),
        output: {
            schema: prompt.output.schema
        }
    });

    if (!output?.links) {
        return {
            scannedUrl: url,
            links: [],
            error: "The AI failed to extract any links from the page.",
        };
    }

    // 3. Check the status of each link in parallel.
    const linkPromises = output.links.map(link => checkLinkStatus({ url: link }));
    const results = await Promise.all(linkPromises);
    
    // 4. Sort results to show broken/problematic links first.
    results.sort((a, b) => {
        const aIsBad = a.status === 0 || a.status >= 400;
        const bIsBad = b.status === 0 || b.status >= 400;
        if (aIsBad && !bIsBad) return -1;
        if (!aIsBad && bIsBad) return 1;
        return a.status - b.status;
    });

    return {
        scannedUrl: url,
        links: results,
    };
  }
);
