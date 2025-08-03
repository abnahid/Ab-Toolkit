
/**
 * @fileOverview Zod schemas and TypeScript types for the websiteChat flow.
 *
 * This file is separate from the flow definition to avoid exporting non-async
 * functions from a 'use server' file, which would cause a build error.
 */

import { z } from 'genkit';
import { MessageData } from 'genkit';

export const WebsiteChatInputSchema = z.object({
  message: z.string().describe("The user's message to the chatbot."),
  userName: z.string().nullable().describe("The user's name, if known."),
  history: z.array(MessageData).optional().describe("The conversation history."),
});
export type WebsiteChatInput = z.infer<typeof WebsiteChatInputSchema>;

const SuggestedToolSchema = z.object({
    name: z.string().describe("The name of the suggested tool."),
    path: z.string().describe("The path to the suggested tool, e.g., /dashboard/sitemap-generator.")
});

export const WebsiteChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's text response to the user."),
  suggestedTool: SuggestedToolSchema.optional().describe("A tool suggestion if relevant to the user's query."),
  toolCalled: z.object({
    name: z.string(),
    args: z.any(),
  }).optional().describe("Information about a tool that was called by the AI."),
});
export type WebsiteChatOutput = z.infer<typeof WebsiteChatOutputSchema>;
