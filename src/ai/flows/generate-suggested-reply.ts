'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating suggested replies to emails.
 *
 * - generateSuggestedReply - A function that generates a suggested reply for an email.
 * - GenerateSuggestedReplyInput - The input type for the generateSuggestedReply function.
 * - GenerateSuggestedReplyOutput - The return type for the generateSuggestedReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSuggestedReplyInputSchema = z.object({
  emailContent: z
    .string()
    .describe('The content of the email to generate a reply for.'),
});
export type GenerateSuggestedReplyInput = z.infer<typeof GenerateSuggestedReplyInputSchema>;

const GenerateSuggestedReplyOutputSchema = z.object({
  suggestedReply: z
    .string()
    .describe('The AI-generated suggested reply for the email.'),
});
export type GenerateSuggestedReplyOutput = z.infer<typeof GenerateSuggestedReplyOutputSchema>;

export async function generateSuggestedReply(
  input: GenerateSuggestedReplyInput
): Promise<GenerateSuggestedReplyOutput> {
  return generateSuggestedReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSuggestedReplyPrompt',
  input: {schema: GenerateSuggestedReplyInputSchema},
  output: {schema: GenerateSuggestedReplyOutputSchema},
  prompt: `You are an AI assistant specializing in drafting email replies.

  Given the content of an email, generate a concise and helpful suggested reply.

  Email Content: {{{emailContent}}}
  `,
});

const generateSuggestedReplyFlow = ai.defineFlow(
  {
    name: 'generateSuggestedReplyFlow',
    inputSchema: GenerateSuggestedReplyInputSchema,
    outputSchema: GenerateSuggestedReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
