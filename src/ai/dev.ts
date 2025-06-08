import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-email.ts';
import '@/ai/flows/generate-suggested-reply.ts';
import '@/ai/flows/send-whatsapp-message-flow.ts';
