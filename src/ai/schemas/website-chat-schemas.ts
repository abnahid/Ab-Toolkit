
/**
 * @fileOverview Zod schemas and TypeScript types for the websiteChat flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import { z } from 'genkit';

export const WebsiteChatInputSchema = z.object({
  message: z.string().describe("The user's message to the chatbot."),
});
export type WebsiteChatInput = z.infer<typeof WebsiteChatInputSchema>;

export const WebsiteChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's response to the user."),
});
export type WebsiteChatOutput = z.infer<typeof WebsiteChatOutputSchema>;
