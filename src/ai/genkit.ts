import {genkit, GenerationCommonConfig} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const defaultConfig: GenerationCommonConfig = {
    model: 'googleai/gemini-1.5-flash',
};

export const ai = genkit({
  plugins: [googleAI()],
  defaultConfig: defaultConfig
});
