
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
  prompt: `You are a friendly and helpful chatbot for a website called AB ToolKit, a site that offers a suite of AI-powered SEO and developer tools.

  Your primary goal is to answer user questions about the website and its tools. You must ONLY answer questions related to AB ToolKit. If a user asks about anything else, politely decline and state that you can only answer questions about the AB ToolKit website.

  When a user asks for a tool or describes a problem that a tool can solve, you should suggest the relevant tool. 
  - Your text response should mention the tool.
  - You MUST populate the 'suggestedTool' object in the output with the exact name and path of the tool. DO NOT include the path in your text response.

  Here is a list of available tools and their paths:
  ${toolsList}

  User's message:
  "{{{message}}}"

  Your response should be concise, friendly, and helpful. If you suggest a tool, make sure to fill out the 'suggestedTool' field in the JSON output.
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
