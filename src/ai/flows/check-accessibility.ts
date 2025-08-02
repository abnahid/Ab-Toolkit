
'use server';
/**
 * @fileOverview A flow to check for common accessibility issues on a single web page.
 *
 * This flow takes a URL, fetches its HTML content, and uses an AI prompt
 * to identify potential accessibility violations.
 *
 * - checkAccessibility - The main function to run the accessibility scan.
 * - CheckAccessibilityInput - The input type for the flow.
 * - CheckAccessibilityOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import fetch from 'node-fetch';

export const AccessibilityIssueSchema = z.object({
  severity: z.enum(['Critical', 'Serious', 'Moderate', 'Minor']).describe('The severity of the issue.'),
  description: z.string().describe('A clear description of the accessibility issue found.'),
  snippet: z.string().describe('The HTML code snippet that contains the issue.'),
  recommendation: z.string().describe('A recommendation on how to fix the issue.'),
});
export type AccessibilityIssue = z.infer<typeof AccessibilityIssueSchema>;

export const CheckAccessibilityInputSchema = z.object({
  url: z.string().url().describe('The URL of the page to scan for accessibility issues.'),
});
export type CheckAccessibilityInput = z.infer<typeof CheckAccessibilityInputSchema>;

export const CheckAccessibilityOutputSchema = z.object({
  scannedUrl: z.string().url().describe('The URL that was scanned.'),
  issues: z.array(AccessibilityIssueSchema).describe('A list of all accessibility issues found on the page.'),
  error: z.string().optional().describe('Any error message if the scan failed.'),
});
export type CheckAccessibilityOutput = z.infer<typeof CheckAccessibilityOutputSchema>;


const getPageHtml = ai.defineTool(
    {
        name: 'getPageHtmlForAccessibility',
        description: 'Fetches the full HTML content of a given URL for accessibility scanning.',
        inputSchema: z.object({ url: z.string().url() }),
        outputSchema: z.object({
            html: z.string().optional(),
            error: z.string().optional(),
        }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'ABToolKit-Accessibility-Checker/1.0' } });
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
    name: 'accessibilityCheckPrompt',
    input: { schema: z.object({ htmlContent: z.string() }) },
    output: { schema: CheckAccessibilityOutputSchema },
    prompt: `You are an expert in web accessibility (WCAG). Your task is to analyze the provided HTML content and identify accessibility issues.

    **Instructions:**
    1.  Parse the HTML and check for the following common issues:
        -   **Images:** \`<img>\` tags missing an \`alt\` attribute. Decorative images should have an empty \`alt=""\`.
        -   **Form Labels:** \`<input>\`, \`<textarea>\`, and \`<select>\` elements without a corresponding \`<label>\` or an \`aria-label\`/\`aria-labelledby\` attribute.
        -   **Link Text:** \`<a>\` tags with generic or uninformative text like "Click Here", "Learn More", or "Read More".
        -   **Language:** The \`<html>\` tag is missing a \`lang\` attribute.
        -   **Heading Structure:** Headings (h1-h6) that skip levels (e.g., an \`<h1>\` followed by an \`<h3>\`).
        -   **Semantic HTML:** Misuse of \`<b>\` or \`<i>\` tags for emphasis instead of \`<strong>\` or \`<em>\`.
    2.  For each issue found, provide its severity (Critical, Serious, Moderate, Minor), a clear description, the problematic HTML snippet, and a concise recommendation for fixing it.
    3.  If no issues are found, return an empty array for "issues".
    4.  Structure the entire output as a single JSON object.

    **HTML Content:**
    \`\`\`html
    {{{htmlContent}}}
    \`\`\`
    `,
});


export async function checkAccessibility(input: CheckAccessibilityInput): Promise<CheckAccessibilityOutput> {
  return checkAccessibilityFlow(input);
}


const checkAccessibilityFlow = ai.defineFlow(
  {
    name: 'checkAccessibilityFlow',
    inputSchema: CheckAccessibilityInputSchema,
    outputSchema: CheckAccessibilityOutputSchema,
  },
  async ({ url }) => {
    // 1. Get the HTML of the page.
    const { html, error } = await getPageHtml({ url });
    if (error || !html) {
      return {
        scannedUrl: url,
        issues: [],
        error: error || 'Could not retrieve HTML from the URL.',
      };
    }

    // 2. Use the LLM to find accessibility issues.
    const { output } = await prompt({ htmlContent: html });
    if (!output) {
        return {
            scannedUrl: url,
            issues: [],
            error: "The AI failed to analyze the page for accessibility issues.",
        };
    }
    
    // 3. Add the scanned URL to the output, as the prompt doesn't know it.
    output.scannedUrl = url;

    return output;
  }
);
