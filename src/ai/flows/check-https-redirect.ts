
'use server';
/**
 * @fileOverview A flow to check if a domain properly redirects from HTTP to HTTPS.
 *
 * This flow takes a domain, uses a tool to make an HTTP request and inspect
 * the response headers, and determines if a secure redirect is in place.
 *
 * - checkHttpsRedirect - The main function to run the redirect check.
 * - CheckHttpsRedirectInput - The input type for the flow.
 * - CheckHttpsRedirectOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import fetch from 'node-fetch';
import { CheckHttpsRedirectInputSchema, CheckHttpsRedirectOutputSchema, type CheckHttpsRedirectInput, type CheckHttpsRedirectOutput } from '@/ai/schemas/check-https-redirect-schemas';


const checkRedirect = ai.defineTool(
  {
    name: 'checkRedirect',
    description: 'Checks the redirect status of a given domain from HTTP to HTTPS.',
    inputSchema: CheckHttpsRedirectInputSchema,
    outputSchema: CheckHttpsRedirectOutputSchema,
  },
  async ({ domain }) => {
    const httpUrl = `http://${domain}`;
    try {
      const response = await fetch(httpUrl, { redirect: 'manual', timeout: 5000 });
      const location = response.headers.get('location');

      if (response.status >= 300 && response.status < 400 && location) {
        if (location.startsWith(`https://${domain}`)) {
          return {
            domain,
            status: 'success',
            message: `Properly redirects from HTTP to HTTPS with a ${response.status} status code.`,
            details: {
              statusCode: response.status,
              redirectLocation: location,
            },
          };
        } else {
          return {
            domain,
            status: 'failure',
            message: `Redirects to a different or non-HTTPS location: ${location}.`,
            details: {
              statusCode: response.status,
              redirectLocation: location,
            },
          };
        }
      } else {
        return {
          domain,
          status: 'failure',
          message: `Does not redirect. Received a ${response.status} status code.`,
          details: {
            statusCode: response.status,
          },
        };
      }
    } catch (error: any) {
      if (error.name === 'FetchError') {
        // Common errors: DNS lookup failed, connection refused, timeout
         return {
            domain,
            status: 'error',
            message: `Could not connect to the domain. It may be offline, misconfigured, or not exist. (Reason: ${error.code || error.message})`,
        };
      }
       return {
        domain,
        status: 'error',
        message: `An unexpected error occurred: ${error.message}`,
      };
    }
  }
);


export async function checkHttpsRedirect(input: CheckHttpsRedirectInput): Promise<CheckHttpsRedirectOutput> {
  return checkHttpsRedirectFlow(input);
}


const checkHttpsRedirectFlow = ai.defineFlow(
  {
    name: 'checkHttpsRedirectFlow',
    inputSchema: CheckHttpsRedirectInputSchema,
    outputSchema: CheckHttpsRedirectOutputSchema,
  },
  async ( input ) => {
    // This flow simply calls the tool. The AI prompt isn't strictly necessary here
    // as the tool's logic is deterministic and covers the required outcomes.
    // The flow structure is maintained for consistency and future extensibility.
    return await checkRedirect(input);
  }
);
