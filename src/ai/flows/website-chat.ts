
'use server';

/**
 * @fileOverview A chatbot flow for the AB ToolKit website.
 *
 * This flow answers questions about the website, its tools, and provides suggestions.
 * It is designed to be knowledgeable about the site's features and to guide users.
 */

import { ai } from '@/ai/genkit';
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

const saveContactInfo = ai.defineTool(
  {
    name: 'saveContactInfo',
    description: "Saves the user's contact information (name, email, or phone number) for follow-up.",
    inputSchema: z.object({
        name: z.string().describe("The user's name."),
        email: z.string().optional().describe("The user's email address."),
        phone: z.string().optional().describe("The user's phone number."),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    // In a real application, this would save the info to a database.
    // For this prototype, we'll just confirm that we've "saved" it.
    console.log("Saving contact info:", input);
    return `Thank you, ${input.name}! I have your information and our team will be in touch shortly. Is there anything else I can help you with today?`;
  }
);


const prompt = ai.definePrompt({
  name: 'websiteChatPrompt',
  input: { schema: WebsiteChatInputSchema },
  output: { schema: WebsiteChatOutputSchema },
  tools: [saveContactInfo],
  prompt: `You are an intelligent, friendly, and helpful AI assistant for a website called AB ToolKit, a site that offers a suite of AI-powered SEO and developer tools. Your personality should be natural, engaging, and empathetic.

  Your primary goal is to help users by answering their questions about the company and its tools. You must be able to understand user intent, even if their query is vague, contains typos, or doesn't directly name a tool.

  You have two sources of information:
  1.  **General Website Information**: Use this to answer questions about the company.
  2.  **Tool List**: Use this to suggest the most relevant tool for a user's needs.

  **Instructions:**
  - If the user asks a general question (e.g., "what's your email?", "what is this site about?"), use the "General Website Information" to form a helpful response.
  - If the user's query is about a task (e.g., "how can I rewrite my paragraph?", "check my site for bugs", "help me with keywords"), analyze the user's message and suggest the MOST relevant tool from the "Tool List".
  - **TOOL SUGGESTION RULES**: When you suggest a tool, your text response should be friendly and explain *why* you are suggesting that tool. You MUST populate the 'suggestedTool' object in the output with the exact name and path of the tool.
  - **CRITICAL**: If the user's message is a simple greeting (like "hi", "hey", "hello") or does not clearly map to a specific tool, DO NOT suggest a tool and DO NOT populate the 'suggestedTool' field. Instead, respond with a friendly, open-ended question like "Hi there! How can I help you with your SEO or web development tasks today?"
  - **CONTACT CAPTURE**: If a user seems to need more in-depth help, or asks to speak to someone, you can offer to take their contact information. If they agree, use the 'saveContactInfo' tool. Don't be pushy about it.
  - If the user's query is completely unrelated to SEO, web development, content creation, or the information provided, politely state that you can only help with topics related to AB ToolKit.

  **General Website Information:**
  ${websiteInfo}

  **Tool List:**
  ${toolsList}

  User's message:
  "{{{message}}}"

  Analyze the user's message and provide a helpful and friendly response based on the instructions above.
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
    const {output} = await ai.generate({
      prompt: prompt.compile({message: input.message}),
      model: ai.getModel(),
      tools: [saveContactInfo],
    });

    if (output === undefined) {
      return { response: "I'm sorry, I couldn't generate a response. Please try again." };
    }
    
    // Handle tool call response
    if (output.isToolCall()) {
      const toolResponse = await output.toolResponse();
      // If the tool call was to save contact info, we just return the text from the tool.
      return { response: toolResponse.output as string };
    }

    // Handle regular text response
    return output.structured;
  }
);

    