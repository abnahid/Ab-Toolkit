'use server';
/**
 * @fileOverview A flow to crawl a website and find broken links (404s).
 *
 * This flow takes a starting URL, crawls pages on the same domain, and checks
 * the HTTP status of all found links.
 *
 * - findBrokenLinks - The main function to start the crawl.
 * - FindBrokenLinksInput - The input type for the flow.
 * - FindBrokenLinksOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import fetch from 'node-fetch';
import {
    FindBrokenLinksInputSchema,
    FindBrokenLinksOutputSchema,
    type FindBrokenLinksInput,
    type FindBrokenLinksOutput,
    type LinkCheckResult,
} from '@/ai/schemas/find-broken-links-schemas';
import { googleAI } from '@genkit-ai/googleai';

const MAX_PAGES_TO_CRAWL = 25; // Limit the crawl to prevent long runs
const MAX_CONCURRENT_REQUESTS = 5;

// Tool to get HTML and extract links
const getAndExtractLinks = ai.defineTool(
    {
        name: 'getAndExtractLinks',
        description: 'Fetches HTML from a URL and extracts all same-domain links.',
        inputSchema: z.object({ url: z.string().url(), baseUrl: z.string().url() }),
        outputSchema: z.object({
            links: z.array(z.string().url()).optional(),
            error: z.string().optional(),
        }),
    },
    async ({ url, baseUrl }) => {
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'ABToolKit-Link-Crawler/1.0' }, redirect: 'follow' });
            if (!response.ok) {
                return { error: `Failed to fetch page with status: ${response.status}` };
            }
            const contentType = response.headers.get('content-type') || '';
            if (!contentType.includes('text/html')) {
                return { links: [] }; // Not an HTML page, no links to extract
            }

            const html = await response.text();
            const baseDomain = new URL(baseUrl).hostname;

            const prompt = `You are an expert HTML parser. From the following HTML content, extract all unique hyperlink URLs from the 'href' attributes of <a> tags.
            - The base URL is ${url}. Convert all relative links to absolute URLs.
            - Only include links that belong to the domain: ${baseDomain}.
            - Ignore mailto:, tel:, javascript:, and anchor links (e.g., #section).
            - Return a unique list of absolute URLs.

            HTML Content:
            \`\`\`html
            ${html}
            \`\`\`
            `;

            const { output } = await ai.generate({
                prompt,
                model: googleAI.model('gemini-1.5-flash-latest'),
                output: { schema: z.object({ links: z.array(z.string().url()) }) },
            });

            return { links: output?.links || [] };

        } catch (e: any) {
            return { error: e.message };
        }
    }
);


// Tool to check a single link's status
const checkLinkStatus = ai.defineTool(
    {
        name: 'checkLinkStatus',
        description: 'Checks the HTTP status of a single URL using a HEAD request.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: z.object({ url: z.string().url(), status: z.number(), statusText: z.string() }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { method: 'HEAD', redirect: 'follow', timeout: 8000 });
            return { url, status: response.status, statusText: response.statusText };
        } catch (e: any) {
            return { url, status: 0, statusText: 'Request Failed' };
        }
    }
);


export async function findBrokenLinks(input: FindBrokenLinksInput): Promise<FindBrokenLinksOutput> {
    return findBrokenLinksFlow(input);
}


const findBrokenLinksFlow = ai.defineFlow(
  {
    name: 'findBrokenLinksFlow',
    inputSchema: FindBrokenLinksInputSchema,
    outputSchema: FindBrokenLinksOutputSchema,
  },
  async ({ startUrl }) => {
      const visited = new Set<string>();
      const allLinksFound = new Map<string, { foundOn: string }>(); // Map to store link and where it was found
      const queue: string[] = [startUrl];
      const results: LinkCheckResult[] = [];
      let pagesCrawled = 0;

      while (queue.length > 0 && pagesCrawled < MAX_PAGES_TO_CRAWL) {
        const urlToCrawl = queue.shift();
        if (!urlToCrawl || visited.has(urlToCrawl)) {
            continue;
        }

        visited.add(urlToCrawl);
        pagesCrawled++;

        const extractionResult = await getAndExtractLinks({ url: urlToCrawl, baseUrl: startUrl });

        if (extractionResult.links) {
            for (const link of extractionResult.links) {
                if (!allLinksFound.has(link)) {
                    allLinksFound.set(link, { foundOn: urlToCrawl });
                }
                 if (!visited.has(link) && !queue.includes(link)) {
                    queue.push(link);
                }
            }
        }
      }

      const linksToCheck = Array.from(allLinksFound.keys());
      const linkPromises = linksToCheck.map(link => 
        checkLinkStatus({ url: link }).then(res => ({ ...res, foundOn: allLinksFound.get(link)!.foundOn }))
      );
      
      const settledResults = await Promise.allSettled(linkPromises);
      
      settledResults.forEach(result => {
        if(result.status === 'fulfilled') {
            results.push(result.value);
        }
      });
      
      const brokenLinks = results.filter(r => r.status === 0 || r.status >= 400);

      // Sort to show broken links first
      brokenLinks.sort((a, b) => a.status - b.status);

      return {
        crawledUrl: startUrl,
        totalPagesCrawled: visited.size,
        totalLinksChecked: linksToCheck.length,
        brokenLinks,
      };
  }
);
