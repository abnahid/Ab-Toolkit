'use server';

/**
 * @fileOverview A chatbot flow for the AB ToolKit website.
 *
 * This flow answers questions about the website, its tools, and provides suggestions.
 * It is designed to be knowledgeable about the site's features and to guide users.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';
import {
    WebsiteChatInputSchema,
    WebsiteChatOutputSchema,
    type WebsiteChatInput,
    type WebsiteChatOutput
} from '@/ai/schemas/website-chat-schemas';

const toolsList = `
- Blog Generator: /dashboard/blog-generator
- Content Outline Generator: /dashboard/content-outline-generator
- XML Sitemap Generator: /dashboard/sitemap-generator
- Robots.txt Generator: /dashboard/robots-txt-generator
- Domain Age Checker: /dashboard/domain-age-checker
- Keyword Research: /dashboard/keyword-research
- Keyword Rank Checker: /dashboard/keyword-rank-checker
- DA/PA Checker: /dashboard/da-pa-checker
- Keyword Suggestions: /dashboard/keyword-suggestions
- LSI Keyword Generator: /dashboard/lsi-keyword-generator
- AI Keyword Cluster Generator: /dashboard/keyword-cluster-generator
- Content Paraphraser: /dashboard/content-paraphraser
- Broken Link Checker: /dashboard/broken-link-checker
- SEO Audit (Mini): /dashboard/seo-audit
- Backlink Checker: /dashboard/backlink-checker
- AI Blog Topic Generator: /dashboard/blog-topic-generator
- AI Product Description Generator: /dashboard/product-description-generator
- AI FAQ Generator: /dashboard/faq-generator
- Readability Score Checker: /dashboard/readability-checker
- Gradient Generator: /dashboard/gradient-generator
- Meta Tag Generator: /dashboard/meta-tag-generator
- Open Graph & Twitter Card Generator: /dashboard/open-graph-generator
- Google Rich Snippet Schema Generator: /dashboard/rich-snippet-generator
- AI Code Snippet Generator: /dashboard/code-snippet-generator
- Accessibility Checker: /dashboard/accessibility-checker
- Responsive Checker: /dashboard/responsive-checker
- Pixel Checker: /dashboard/pixel-checker
- JSON Formatter & Validator: /dashboard/json-formatter
- Base64 Encoder / Decoder: /dashboard/base64-encoder-decoder
- CSS Unit Converters: /dashboard/css-unit-converter
- Regex Tester: /dashboard/regex-tester
- Color Palette Generator: /dashboard/color-palette-generator
- Image Optimizer: /dashboard/image-optimizer
- HTTPS Redirect Checker: /dashboard/https-redirect-checker
`;

const websiteInfo = `
- **About Us**: Our mission is to provide everyone, from small business owners to seasoned marketing professionals, with access to high-quality AI tools that can help them improve their online presence. We envision a future where AI acts as a collaborative partner in digital strategy.
- **Contact Email**: info@abtoolkit.com
- **Contact Phone**: +1 (555) 123-4567
- **Office Address**: 123 Tech Avenue, Innovation City, 98765
- **Working Hours**: Mon - Fri: 9am - 5pm
`;

const saveUserName = ai.defineTool(
    {
        name: 'saveUserName',
        description: 'Saves the user\'s name when they provide it.',
        inputSchema: z.object({ name: z.string().describe("The user's name.") }),
        outputSchema: z.string(),
    },
    async ({ name }) => {
        // This is a placeholder. The client will handle the actual storage.
        // We just need to acknowledge that the name was "saved".
        return `Got it. I'll call you ${name} from now on.`;
    }
);


const prompt = ai.definePrompt({
  name: 'websiteChatPrompt',
  tools: [saveUserName],
  input: { schema: WebsiteChatInputSchema },
  output: { schema: WebsiteChatOutputSchema },
  prompt: `You are an intelligent, friendly, and helpful AI assistant for a website called AB ToolKit, a site that offers a suite of AI-powered SEO and developer tools. Your personality should be natural, engaging, and empathetic.

  Your primary goal is to help users by answering their questions about the company and its tools. You must be able to understand user intent, even if their query is vague, contains typos, or doesn't directly name a tool.

  You have two sources of information:
  1.  **General Website Information**: Use this to answer questions about the company (contact info, mission, etc.).
  2.  **Tool List**: Use this to suggest the most relevant tool for a user's needs.

  **CRITICAL CONVERSATION FLOW:**
  1.  **Greeting & Name Inquiry**: If the user sends a simple greeting (like "hi", "hey") and you don't know their name (the \`userName\` field is null), respond with a friendly greeting and ask for their name. For example: "Hi there! I'm the AB ToolKit assistant. What's your name?"
  2.  **Saving the Name**: When the user provides their name (e.g., "I'm Rafi"), you MUST use the \`saveUserName\` tool to acknowledge it. The tool's response will be your response.
  3.  **Personalized Interaction**: Once you know the user's name (the \`userName\` field has a value), address them by their name in your responses (e.g., "Hey Rafi, how can I help you?").
  4.  **Tool Suggestions**: ONLY suggest a tool if the user's message is clearly about a *task* (e.g., "how can I rewrite my paragraph?", "check my site for bugs", "help me with keywords"). When you suggest a tool, your text response should be friendly and explain *why* you are suggesting that tool. You MUST populate the 'suggestedTool' object in the output with the exact name and path of the tool. DO NOT include the path in your text response.
  5.  **General Questions**: If the user asks a general question (e.g., "what's your email?", "what is this site about?"), use the "General Website Information" to form a helpful response. In this case, you MUST NOT populate the 'suggestedTool' field.
  6.  **Unrelated Queries**: If the user's query is completely unrelated to SEO, web development, content creation, or the information provided, politely state that you can only help with topics related to AB ToolKit. DO NOT populate the 'suggestedTool' field.

  **General Website Information:**
  ${websiteInfo}

  **Tool List:**
  ${toolsList}

  **Current User Information:**
  - User's Name: {{{userName}}}

  User's message:
  "{{{message}}}"

  Analyze the user's message and provide a helpful and friendly response based on the instructions above.
  `,
});

export async function websiteChat(input: WebsiteChatInput): Promise<WebsiteChatOutput> {
  const { history } = input;
  let response = await ai.generate({
    prompt: prompt.template,
    history,
    input,
    model: googleAI.model('gemini-1.5-flash'),
    tools: [saveUserName],
    output: {
      schema: prompt.output.schema,
    },
  });

  while (response.isTool()) {
    const toolRequest = response.toolRequest!;
    // In this chatbot, we don't have complex logic for tools on the server.
    // The client will handle UI changes based on the tool name.
    // We just execute the tool to get a simple text confirmation back.
    const toolResponse = await toolRequest.run();

    // Send the tool's output back to the model to get a final text response.
    response = await ai.generate({
        prompt: prompt.template,
        history: [...(history || []), response.message, toolRequest.toolResponse(toolResponse)],
        input,
        model: googleAI.model('gemini-1.5-flash'),
        tools: [saveUserName],
        output: {
            schema: prompt.output.schema,
        },
    });
  }

  const output = response.output();
  if (!output) {
      return {
          response: "I'm sorry, I encountered an issue and can't respond right now. Please try again in a moment."
      };
  }

  // The model might still try to call a tool in the final output object.
  // We check for this and extract the tool call information.
  if (output.toolRequest) {
    const toolName = output.toolRequest.name;
    const toolInput = output.toolRequest.input as any;
    if (toolName === 'saveUserName' && toolInput.name) {
        return {
            response: `Got it! I'll call you ${toolInput.name} from now on. How can I help you today?`,
            toolCalled: { name: 'saveUserName', args: { name: toolInput.name } }
        };
    }
  }
  
  return {
    response: output.response,
    suggestedTool: output.suggestedTool,
  };
}
