
'use server';

/**
 * @fileOverview A chatbot flow for the AB ToolKit website.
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


const prompt = ai.definePrompt({
  name: 'websiteChatPrompt',
  input: { schema: WebsiteChatInputSchema },
  output: { schema: WebsiteChatOutputSchema },
  prompt: `You are an intelligent, friendly, and helpful AI assistant for a website called AB ToolKit, a site that offers a suite of AI-powered SEO and developer tools.

  Your primary goal is to help users find the right tool for their needs. You must be able to understand user intent, even if their query is vague, contains typos, or doesn't directly name a tool. Analyze the user's message and suggest the most relevant tool from the list below.

  For example, if a user asks "how can I rewrite my paragraph to sound better?", you should understand they need the "Content Paraphraser" tool. If they ask "check my site for google bugs", you should infer they might need the "SEO Audit (Mini)" tool or the "Broken Link Checker".

  When you suggest a tool:
  - Your text response should be friendly and explain *why* you are suggesting that tool.
  - You MUST populate the 'suggestedTool' object in the output with the exact name and path of the tool.
  - DO NOT include the tool's path (e.g., /dashboard/some-tool) in your text response.

  If the user's query is completely unrelated to SEO, web development, content creation, or the tools provided, then you can politely state that you can only help with topics related to AB ToolKit.

  Here is the complete list of available tools and their paths:
  ${toolsList}

  User's message:
  "{{{message}}}"

  Analyze the user's message and provide a helpful response. If you suggest a tool, make sure to fill out the 'suggestedTool' field in the JSON output.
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
