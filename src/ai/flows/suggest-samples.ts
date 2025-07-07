'use server';

/**
 * @fileOverview AI tool that recommends complimentary audio samples based on the key and tempo of currently loaded samples.
 *
 * - suggestSamples - A function that handles the sample suggestion process.
 * - SuggestSamplesInput - The input type for the suggestSamples function.
 * - SuggestSamplesOutput - The return type for the suggestSamples function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSamplesInputSchema = z.object({
  currentSamples: z.array(
    z.object({
      name: z.string().describe('The name of the audio sample.'),
      key: z.string().describe('The musical key of the audio sample (e.g., Cmaj, Amin).'),
      tempo: z.number().describe('The tempo of the audio sample in BPM.'),
      instrument: z.string().describe('The type of instrument'),
    })
  ).describe('A list of currently used audio samples with their key and tempo.'),
});

export type SuggestSamplesInput = z.infer<typeof SuggestSamplesInputSchema>;

const SuggestSamplesOutputSchema = z.object({
  suggestedSamples: z.array(
    z.object({
      name: z.string().describe('The name of the suggested audio sample.'),
      key: z.string().describe('The musical key of the suggested audio sample.'),
      tempo: z.number().describe('The tempo of the suggested audio sample in BPM.'),
      instrument: z.string().describe('The type of instrument'),
    })
  ).describe('A list of suggested audio samples that are compatible with the current samples.'),
});

export type SuggestSamplesOutput = z.infer<typeof SuggestSamplesOutputSchema>;

export async function suggestSamples(input: SuggestSamplesInput): Promise<SuggestSamplesOutput> {
  return suggestSamplesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSamplesPrompt',
  input: {schema: SuggestSamplesInputSchema},
  output: {schema: SuggestSamplesOutputSchema},
  prompt: `You are an AI music assistant that suggests audio samples to users based on the key and tempo of their currently used samples.

  Current Samples:
  {{#each currentSamples}}
  - Name: {{this.name}}, Key: {{this.key}}, Tempo: {{this.tempo}} BPM, Instrument: {{this.instrument}}
  {{/each}}

  Suggest 3 audio samples that would complement the current samples, considering their key, tempo, and instrument type. Provide the suggested sample name, key, tempo, and instrument type.
  Format the output as a JSON array of objects with 'name', 'key', 'tempo', and 'instrument' fields.
  `,
});

const suggestSamplesFlow = ai.defineFlow(
  {
    name: 'suggestSamplesFlow',
    inputSchema: SuggestSamplesInputSchema,
    outputSchema: SuggestSamplesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
