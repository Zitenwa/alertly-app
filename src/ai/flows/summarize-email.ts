'use server';

/**
 * @fileOverview Summarizes email content to provide key information quickly.
 *
 * - summarizeEmail - A function that summarizes the content of an email.
 * - SummarizeEmailInput - The input type for the summarizeEmail function.
 * - SummarizeEmailOutput - The return type for the summarizeEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEmailInputSchema = z.object({
  emailContent: z.string().describe('The complete content of the email to summarize.'),
  emailType: z
    .string()
    .optional()
    .describe(
      'The type of email, e.g., bank alert, job offer, delivery notification.  If not provided, the summarizer will attempt to infer the email type.'
    ),
});
export type SummarizeEmailInput = z.infer<typeof SummarizeEmailInputSchema>;

const SummarizeEmailOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the email content.'),
  suggestedReply: z
    .string()
    .optional()
    .describe('A suggested reply for the email, if applicable.'),
});
export type SummarizeEmailOutput = z.infer<typeof SummarizeEmailOutputSchema>;

export async function summarizeEmail(input: SummarizeEmailInput): Promise<SummarizeEmailOutput> {
  return summarizeEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeEmailPrompt',
  input: {schema: SummarizeEmailInputSchema},
  output: {schema: SummarizeEmailOutputSchema},
  prompt: `You are an AI assistant specializing in summarizing emails and suggesting replies.

  Summarize the following email content, extracting the key information. If the email seems to require a reply, generate a short, suitable response.

  Email Type: {{emailType}}
  Email Content: {{{emailContent}}}

  Summary:  (Provide a short summary of the email content here)

  Suggested Reply (Only if applicable): (If a reply is appropriate, provide a suggested reply.  Otherwise, leave blank.)`,
});

const summarizeEmailFlow = ai.defineFlow(
  {
    name: 'summarizeEmailFlow',
    inputSchema: SummarizeEmailInputSchema,
    outputSchema: SummarizeEmailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
