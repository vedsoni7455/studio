'use server';
/**
 * @fileOverview A Genkit flow for generating clinical notes in SOAP format and drafting prescriptions
 * from recorded consultations.
 *
 * - doctorAutoClinicalNotes - A function that handles the automatic generation of clinical notes and prescriptions.
 * - DoctorAutoClinicalNotesInput - The input type for the doctorAutoClinicalNotes function.
 * - DoctorAutoClinicalNotesOutput - The return type for the doctorAutoClinicalNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const DoctorAutoClinicalNotesInputSchema = z.object({
  consultationAudioUri: z
    .string()
    .describe(
      "The recorded audio of the consultation as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  patientId: z.string().describe('The ID of the patient for whom the notes are being generated.'),
  doctorNotes: z.string().optional().describe('Any brief notes or context provided by the doctor.'),
});
export type DoctorAutoClinicalNotesInput = z.infer<typeof DoctorAutoClinicalNotesInputSchema>;

// Output Schema
const DoctorAutoClinicalNotesOutputSchema = z.object({
  soapNotes: z.object({
    subjective: z.string().describe('The Subjective section of the SOAP note, based on patient complaints and history.'),
    objective: z.string().describe('The Objective section of the SOAP note, based on observations, examination findings, and lab results.'),
    assessment: z.string().describe('The Assessment section of the SOAP note, providing the doctor\'s diagnosis or differential diagnoses.'),
    plan: z.string().describe('The Plan section of the SOAP note, outlining the treatment plan, further tests, referrals, and patient education.'),
  }).describe('Clinical notes in SOAP format.'),
  prescriptionDraft: z.string().describe('A draft of the prescription, including medication names, dosages, frequency, and duration.'),
});
export type DoctorAutoClinicalNotesOutput = z.infer<typeof DoctorAutoClinicalNotesOutputSchema>;

// Wrapper function
export async function doctorAutoClinicalNotes(
  input: DoctorAutoClinicalNotesInput
): Promise<DoctorAutoClinicalNotesOutput> {
  return doctorAutoClinicalNotesFlow(input);
}

// Define the prompt
const autoClinicalNotesPrompt = ai.definePrompt({
  name: 'autoClinicalNotesPrompt',
  input: {schema: DoctorAutoClinicalNotesInputSchema},
  output: {schema: DoctorAutoClinicalNotesOutputSchema},
  prompt: `You are an AI assistant specialized in medical documentation. Your task is to transcribe a doctor-patient consultation audio, and then generate comprehensive clinical notes in SOAP format and a draft prescription.\n\nThe SOAP format requires:\n- Subjective: Patient's chief complaint, history of present illness, past medical history, social history, and review of systems.\n- Objective: Physical examination findings, vital signs, laboratory results, and imaging reports.\n- Assessment: Diagnosis, differential diagnoses, and problem list.\n- Plan: Treatment plan, medications, follow-up instructions, referrals, and patient education.\n\nThe prescription draft should clearly list medications, dosages, frequency, and duration.\n\nConsultation Audio: {{media url=consultationAudioUri}}\n\nAdditional Doctor Notes (if any): {{{doctorNotes}}}\n\nGenerate the SOAP notes and prescription draft in the specified JSON format. Ensure all sections are detailed and accurate based on the consultation and notes.`,
});

// Define the flow
const doctorAutoClinicalNotesFlow = ai.defineFlow(
  {
    name: 'doctorAutoClinicalNotesFlow',
    inputSchema: DoctorAutoClinicalNotesInputSchema,
    outputSchema: DoctorAutoClinicalNotesOutputSchema,
  },
  async (input) => {
    const {output} = await autoClinicalNotesPrompt(input);
    if (!output) {
      throw new Error('Failed to generate clinical notes and prescription.');
    }
    return output;
  }
);
