'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing personalized wellness suggestions.
 *
 * - providePersonalizedWellnessSuggestions - A function that offers personalized wellness tools.
 * - PersonalizedWellnessSuggestionsInput - The input type for the providePersonalizedWellnessSuggestions function.
 * - PersonalizedWellnessSuggestionsOutput - The return type for the providePersonalizedWellnessSuggestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedWellnessSuggestionsInputSchema = z.object({
  feelingsOrSituation: z
    .string()
    .describe("The user's feelings, current situation, or mental state."),
});
export type PersonalizedWellnessSuggestionsInput = z.infer<typeof PersonalizedWellnessSuggestionsInputSchema>;

const PersonalizedWellnessSuggestionsOutputSchema = z.object({
  summary: z.string().describe('A brief, empathetic summary of the provided suggestions.'),
  suggestions: z
    .array(
      z.object({
        category: z
          .string()
          .describe('The category of the wellness suggestion (e.g., "Coping Mechanism", "Stress Management", "Mindfulness").'),
        tip: z.string().describe('A specific, actionable wellness tip or coping strategy.'),
      })
    )
    .describe('A list of personalized wellness tips and coping strategies.'),
});
export type PersonalizedWellnessSuggestionsOutput = z.infer<typeof PersonalizedWellnessSuggestionsOutputSchema>;

const personalizedWellnessSuggestionsPrompt = ai.definePrompt({
  name: 'personalizedWellnessSuggestionsPrompt',
  input: { schema: PersonalizedWellnessSuggestionsInputSchema },
  output: { schema: PersonalizedWellnessSuggestionsOutputSchema },
  prompt: `You are a supportive and empathetic mental wellness assistant named MindFlow AI. Your goal is to provide personalized and actionable wellness tools, coping mechanisms, and stress management tips based on the user's input.

Read the user's feelings or situation carefully and offer relevant strategies to help them improve their mental well-being.

Keep your tone compassionate, encouraging, and non-judgmental. Ensure the suggestions are practical and easy to understand.

User's feelings or situation: {{{feelingsOrSituation}}}

Please provide a summary and a list of suggestions, categorizing each tip. Examples of categories include "Coping Mechanism", "Stress Management", "Mindfulness", "Emotional Regulation", "Positive Thinking", "Self-Care", or "Seeking Support".`,
});

const personalizedWellnessSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWellnessSuggestionsFlow',
    inputSchema: PersonalizedWellnessSuggestionsInputSchema,
    outputSchema: PersonalizedWellnessSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedWellnessSuggestionsPrompt(input);
    return output!;
  }
);

export async function providePersonalizedWellnessSuggestions(
  input: PersonalizedWellnessSuggestionsInput
): Promise<PersonalizedWellnessSuggestionsOutput> {
  return personalizedWellnessSuggestionsFlow(input);
}
