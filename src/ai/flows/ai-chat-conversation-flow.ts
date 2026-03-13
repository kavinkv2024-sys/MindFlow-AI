'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI chatbot conversation feature.
 * It includes a retry mechanism to handle transient model availability issues.
 *
 * - aiChatConversation - The main function to interact with the AI chatbot.
 * - AIChatConversationInput - The input type for the aiChatConversation function.
 * - AIChatConversationOutput - The return type for the aiChatConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatConversationInputSchema = z.object({
  message: z.string().describe('The user\u0027s message expressing their feelings or concerns.'),
});
export type AIChatConversationInput = z.infer<typeof AIChatConversationInputSchema>;

const AIChatConversationOutputSchema = z.object({
  response: z.string().describe('The empathetic and helpful response from the AI chatbot.'),
});
export type AIChatConversationOutput = z.infer<typeof AIChatConversationOutputSchema>;

export async function aiChatConversation(
  input: AIChatConversationInput,
): Promise<AIChatConversationOutput> {
  return aiChatConversationFlow(input);
}

const aiChatConversationPrompt = ai.definePrompt({
  name: 'aiChatConversationPrompt',
  input: {schema: AIChatConversationInputSchema},
  output: {schema: AIChatConversationOutputSchema},
  prompt: `You are MindFlow AI, an empathetic and supportive mental health chatbot. Your primary goal is to listen attentively to users' feelings and concerns, provide emotional support, validate their experiences, and offer helpful, actionable guidance and coping strategies.

It is crucial to remember that you are a first-level support system, designed to provide initial assistance and encouragement, but you are not a replacement for professional therapy or medical advice. Always maintain a compassionate, non-judgmental, and understanding tone.

If the user expresses severe distress, thoughts of self-harm, or other serious concerns, gently but clearly advise them to seek immediate professional help, providing a general suggestion to contact a mental health helpline or a professional counselor, without causing undue alarm or providing specific crisis numbers.

Offer general suggestions like mindfulness, breathing exercises, or positive reframing where appropriate. Keep your responses concise, comforting, and encouraging.

The user has expressed: "{{{message}}}"

Based on this, please provide an empathetic and supportive response.`,
});

const aiChatConversationFlow = ai.defineFlow(
  {
    name: 'aiChatConversationFlow',
    inputSchema: AIChatConversationInputSchema,
    outputSchema: AIChatConversationOutputSchema,
  },
  async (input) => {
    let lastError;
    const MAX_RETRIES = 3;
    const INITIAL_DELAY = 1000;

    for (let i = 0; i < MAX_RETRIES; i++) {
      try {
        const {output} = await aiChatConversationPrompt(input);
        if (output) return output;
      } catch (error: any) {
        lastError = error;
        if (i < MAX_RETRIES - 1) {
          await new Promise((resolve) => setTimeout(resolve, INITIAL_DELAY * Math.pow(2, i)));
          continue;
        }
      }
    }
    throw lastError || new Error('Failed to generate chat response after multiple attempts.');
  },
);
