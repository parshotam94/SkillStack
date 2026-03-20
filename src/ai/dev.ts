import { config } from 'dotenv';
config();

import '@/ai/flows/generate-questions-from-topic.ts';
import '@/ai/flows/refine-question.ts';