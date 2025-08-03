
'use server';

/**
 * @fileOverview A chatbot flow for the Fridge Feast website.
 *
 * This flow answers questions about the website, its tools, and provides suggestions.
 * It is designed to be knowledgeable about the site's features and to guide users.
 */

import { ai } from '@/ai/genkit';
import {
    WebsiteChatInputSchema,
    WebsiteChatOutputSchema,
    type WebsiteChatInput,
    type WebsiteChatOutput
} from '@/ai/schemas/website-chat-schemas';

const toolsList = `
- Recipe Generator: /
- Saved Recipes: /saved-recipes
`;


const prompt = ai.definePrompt({
  name: 'websiteChatPrompt',
  input: { schema: WebsiteChatInputSchema },
  output: { schema: WebsiteChatOutputSchema },
  prompt: `You are a friendly and helpful chatbot for a website called Fridge Feast, a site that offers an AI-powered recipe generator.

  Your primary goal is to answer user questions about the website and its tools. You must ONLY answer questions related to Fridge Feast. If a user asks about anything else, politely decline and state that you can only answer questions about the website.

  When a user asks for a tool or describes a problem that a tool can solve, you should suggest the relevant tool and provide its name and path.

  Here is a list of available tools and their paths:
  ${toolsList}

  User's message:
  "{{{message}}}"

  Your response should be concise, friendly, and helpful.
  `,
});

export async function websiteChat(input: WebsiteChatInput): Promise<WebsiteChatOutput> {
  return websiteChatFlow(input);
}


const websiteChatFlow = ai.defineFlow(
  {
    name: 'websiteChatFlow',
    inputSchema: WebsiteChatInputSchema,
    outputSchema: WebsiteChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
