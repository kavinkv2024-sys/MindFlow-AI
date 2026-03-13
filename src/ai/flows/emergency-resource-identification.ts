'use server';
/**
 * @fileOverview A Genkit flow for identifying severe distress in user messages and providing emergency mental health resources.
 * It includes a retry mechanism to handle transient model availability issues.
 *
 * - emergencyResourceIdentification - A function that handles the distress detection and resource provision process.
 * - EmergencyResourceIdentificationInput - The input type for the emergencyResourceIdentification function.
 * - EmergencyResourceIdentificationOutput - The return type for the emergencyResourceIdentification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const EmergencyResourceIdentificationInputSchema = z.object({
  userMessage: z.string().describe('The user\'s current message in the conversation, to be analyzed for signs of distress.'),
});
export type EmergencyResourceIdentificationInput = z.infer<typeof EmergencyResourceIdentificationInputSchema>;

// Output Schema
const EmergencyResourceIdentificationOutputSchema = z.object({
  isDistressed: z.boolean().describe('Whether the user is exhibiting severe distress based on their message.'),
  emergencyResources: z.array(
    z.object({
      name: z.string().describe('The name of the emergency resource (e.g., "National Suicide Prevention Lifeline").'),
      contact: z.string().describe('The contact information for the resource (e.g., "988", "Text HOME to 741741", "website.com").'),
      type: z.enum(['helpline', 'professional_counselor', 'crisis_center', 'other']).describe('The type of emergency resource.'),
    })
  ).describe('A list of emergency mental health resources to suggest if distress is detected. This array should be empty if isDistressed is false.'),
  chatResponse: z.string().describe('A supportive and empathetic response from the chatbot, which may include resource suggestions if distress is detected.'),
});
export type EmergencyResourceIdentificationOutput = z.infer<typeof EmergencyResourceIdentificationOutputSchema>;

// Prompt definition
const emergencyResourceIdentificationPrompt = ai.definePrompt({
  name: 'emergencyResourceIdentificationPrompt',
  input: {schema: EmergencyResourceIdentificationInputSchema},
  output: {schema: EmergencyResourceIdentificationOutputSchema},
  prompt: `You are an AI mental health chatbot designed to provide supportive responses and identify severe distress in users.
Your primary goal is to analyze the user's message for signs of severe distress. If detected, you must proactively suggest appropriate emergency mental health resources.
Always provide a supportive and empathetic response to the user, tailored to their message and distress level.

If the user is exhibiting severe distress (e.g., expressing suicidal thoughts, severe anxiety, hopelessness, or immediate crisis), set "isDistressed" to true and populate "emergencyResources" with relevant contacts.
If the user is not in severe distress, set "isDistressed" to false, and leave "emergencyResources" as an empty array. Do not generate resources if not distressed.

Examples of Emergency Resources to suggest if distress is detected:
- National Suicide Prevention Lifeline: 988 (Helpline)
- Crisis Text Line: Text HOME to 741741 (Helpline)
- NAMI (National Alliance on Mental Illness) Helpline: 1-800-950-NAMI (6264) (Helpline)
- SAMHSA National Helpline: 1-800-662-HELP (4357) (Helpline)
- Your local emergency services: Call 911 (Crisis Center)
- Recommend consulting a licensed therapist or mental health professional (Professional Counselor)

Here is the user's message:
{{{userMessage}}}

Your response MUST be in JSON format, strictly adhering to the provided output schema.`,
});

// Flow definition
const emergencyResourceIdentificationFlow = ai.defineFlow(
  {
    name: 'emergencyResourceIdentificationFlow',
    inputSchema: EmergencyResourceIdentificationInputSchema,
    outputSchema: EmergencyResourceIdentificationOutputSchema,
  },
  async (input) => {
    let lastError;
    const MAX_RETRIES = 3;
    const INITIAL_DELAY = 1000;

    for (let i = 0; i < MAX_RETRIES; i++) {
      try {
        const {output} = await emergencyResourceIdentificationPrompt(input);
        if (output) return output;
      } catch (error: any) {
        lastError = error;
        if (i < MAX_RETRIES - 1) {
          await new Promise((resolve) => setTimeout(resolve, INITIAL_DELAY * Math.pow(2, i)));
          continue;
        }
      }
    }
    throw lastError || new Error('Failed to analyze distress after multiple attempts.');
  }
);

// Wrapper function
export async function emergencyResourceIdentification(input: EmergencyResourceIdentificationInput): Promise<EmergencyResourceIdentificationOutput> {
  return emergencyResourceIdentificationFlow(input);
}
