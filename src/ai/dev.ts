import { config } from 'dotenv';
config();

import '@/ai/flows/teleconsultation-translator.ts';
import '@/ai/flows/doctor-aid-diagnostic-engine.ts';
import '@/ai/flows/doctor-auto-clinical-notes.ts';