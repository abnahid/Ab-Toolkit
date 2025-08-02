
'use server';
/**
 * @fileOverview A flow to check for backlinks of a domain by scraping openlinkprofiler.org.
 *
 * - checkBacklinks - The main function to run the backlink check.
 * - CheckBacklinksInput - The input type for the flow.
 * - CheckBacklinksOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';
import * as cheerio from 'cheerio';
import {
    CheckBacklinksInputSchema,
    CheckBacklinksOutputSchema,
    type CheckBacklinksInput,
    type CheckBacklinksOutput,
} from '@/ai/schemas/check-backlinks-schemas';

const scrapeBacklinks = ai.defineTool(
    {
        name: 'scrapeBacklinks',
        description: 'Scrapes openlinkprofiler.org for backlinks of a given domain.',
        inputSchema: CheckBacklinksInputSchema,
        outputSchema: CheckBacklinksOutputSchema,
    },
    async ({ domain }) => {
        const url = `https://openlinkprofiler.org/r/${domain}`;
        try {
            const response = await axios.get(url, {
                 headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
                    'Referer': 'https://openlinkprofiler.org/',
                }
            });
            const $ = cheerio.load(response.data);

            const links: any[] = [];
            
            // Look for the table with the backlinks
            const rows = $('#links_table tbody tr');

            if (rows.length === 0) {
                 return {
                    domain,
                    backlinks: [],
                    error: "No backlinks found or the table structure has changed. Please try another domain.",
                };
            }
            
            rows.each((i, el) => {
                const sourceUrl = $(el).find('td').eq(0).find('a').attr('href');
                const anchorText = $(el).find('td').eq(0).find('a').text();
                const linkInfluenceScore = $(el).find('td').eq(1).text().trim();
                const dateFound = $(el).find('td').eq(4).text().trim();

                if(sourceUrl && anchorText) {
                    links.push({
                        sourceUrl,
                        anchorText,
                        linkInfluenceScore,
                        dateFound,
                    });
                }
            });

            return {
                domain,
                backlinks: links,
            };

        } catch (error: any) {
            console.error('Failed to scrape backlinks:', error);
             if (error.response) {
                return { domain, backlinks: [], error: `Failed to fetch the checker page. Status: ${error.response.status}` };
            }
            return { domain, backlinks: [], error: `An unexpected error occurred: ${error.message}` };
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
    return await scrapeBacklinks(input);
  }
);
