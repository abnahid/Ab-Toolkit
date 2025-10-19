import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI()],
  // Use a more powerful model for content generation
  model: 'googleai/gemini-1.5-pro-latest',
});
