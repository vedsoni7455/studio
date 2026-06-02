'use server';
/**
 * @fileOverview An AI diagnostic engine for doctors to receive differential diagnoses.
 *
 * - doctorAidDiagnosticEngine - A function that processes patient data to provide a differential diagnosis.
 * - DoctorAidDiagnosticEngineInput - The input type for the doctorAidDiagnosticEngine function.
 * - DoctorAidDiagnosticEngineOutput - The return type for the doctorAidDiagnosticEngine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoctorAidDiagnosticEngineInputSchema = z.object({
  symptomsText: z
    .string()
    .optional()
    .describe('Patient symptoms described in text.'),
  symptomsVoiceDataUri: z
    .string()
    .optional()
    .describe(
      "A voice recording of patient symptoms, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  labReportDataUri: z
    .string()
    .optional()
    .describe(
      "An uploaded lab report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  imagingDataUri: z
    .string()
    .optional()
    .describe(
      "An uploaded imaging scan (e.g., X-ray, CT), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DoctorAidDiagnosticEngineInput = z.infer<
  typeof DoctorAidDiagnosticEngineInputSchema
>;

const DoctorAidDiagnosticEngineOutputSchema = z.object({
  diagnosis: z.string().describe('The differential diagnosis provided by the AI.'),
  confidenceScore:
    z.number().min(0).max(100).describe('The AI\'s confidence level (0-100%) for the diagnosis.'),
  explanation:
    z.string().describe('A brief explanation of the reasoning behind the diagnosis.'),
  recommendedTests:
    z.array(z.string()).describe('Suggested additional tests or follow-ups.'),
});
export type DoctorAidDiagnosticEngineOutput = z.infer<
  typeof DoctorAidDiagnosticEngineOutputSchema
>;

export async function doctorAidDiagnosticEngine(
  input: DoctorAidDiagnosticEngineInput
): Promise<DoctorAidDiagnosticEngineOutput> {
  return doctorAidDiagnosticEngineFlow(input);
}

const doctorAidDiagnosticEnginePrompt = ai.definePrompt({
  name: 'doctorAidDiagnosticEnginePrompt',
  input: {schema: DoctorAidDiagnosticEngineInputSchema},
  output: {schema: DoctorAidDiagnosticEngineOutputSchema},
  prompt: `You are an AI diagnostic assistant for doctors. Analyze the provided patient information to generate a differential diagnosis. Provide a confidence score (0-100%), a concise explanation, and suggest any necessary follow-up tests. Focus on Indian healthcare realities and common conditions.

{{#if symptomsText}}
Patient Symptoms (Text): {{{symptomsText}}}
{{/if}}

{{#if symptomsVoiceDataUri}}
Patient Symptoms (Voice Recording): {{media url=symptomsVoiceDataUri}}
{{/if}}

{{#if labReportDataUri}}
Lab Report: {{media url=labReportDataUri}}
{{/if}}

{{#if imagingDataUri}}
Imaging Scan: {{media url=imagingDataUri}}
{{/if}}

Based on the above, provide your differential diagnosis in JSON format:
`,
});

const doctorAidDiagnosticEngineFlow = ai.defineFlow(
  {
    name: 'doctorAidDiagnosticEngineFlow',
    inputSchema: DoctorAidDiagnosticEngineInputSchema,
    outputSchema: DoctorAidDiagnosticEngineOutputSchema,
  },
  async input => {
    const {output} = await doctorAidDiagnosticEnginePrompt(input);
    return output!;
  }
);
