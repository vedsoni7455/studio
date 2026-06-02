'use server';

/**
 * @fileOverview A Genkit flow for real-time, bidirectional translation during teleconsultations.
 *
 * - teleconsultationTranslator - A function that handles text translation between specified languages.
 * - TeleconsultationTranslatorInput - The input type for the teleconsultationTranslator function.
 * - TeleconsultationTranslatorOutput - The return type for the teleconsultationTranslator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TeleconsultationTranslatorInputSchema = z.object({
  text: z.string().describe('The text message to be translated.'),
  sourceLanguage: z.string().describe('The original language of the text (e.g., "English", "Hindi", "Marathi", "Gujarati", etc.).'),
  targetLanguage: z.string().describe('The language to translate the text into (e.g., "English", "Hindi", "Marathi", "Gujarati", etc.).'),
});
export type TeleconsultationTranslatorInput = z.infer<typeof TeleconsultationTranslatorInputSchema>;

const TeleconsultationTranslatorOutputSchema = z.object({
  translatedText: z.string().describe('The translated text in the target language.'),
});
export type TeleconsultationTranslatorOutput = z.infer<typeof TeleconsultationTranslatorOutputSchema>;

export async function teleconsultationTranslator(
  input: TeleconsultationTranslatorInput
): Promise<TeleconsultationTranslatorOutput> {
  return teleconsultationTranslatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'teleconsultationTranslatorPrompt',
  input: {schema: TeleconsultationTranslatorInputSchema},
  output: {schema: TeleconsultationTranslatorOutputSchema},
  prompt: `You are a professional medical translator. Your task is to accurately translate text from the source language to the target language.
Ensure the translation maintains the original meaning, medical terminology, and context suitable for a teleconsultation between a doctor and a patient.
Do not add any additional commentary or conversational filler. Only provide the translated text.

Source Language: {{{sourceLanguage}}}
Target Language: {{{targetLanguage}}}
Text to translate:
{{{text}}}`,
});

const teleconsultationTranslatorFlow = ai.defineFlow(
  {
    name: 'teleconsultationTranslatorFlow',
    inputSchema: TeleconsultationTranslatorInputSchema,
    outputSchema: TeleconsultationTranslatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
