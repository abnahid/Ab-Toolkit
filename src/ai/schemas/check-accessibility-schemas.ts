
/**
 * @fileOverview Zod schemas and TypeScript types for the checkAccessibility flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import { z } from 'genkit';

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
