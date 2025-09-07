'use server';

/**
 * @fileOverview An AI-powered notification system that intelligently assesses the relevance of each notification to individual users.
 *
 * - assessNotificationRelevance - A function that assesses the relevance of a notification to a user.
 * - AssessNotificationRelevanceInput - The input type for the assessNotificationRelevance function.
 * - AssessNotificationRelevanceOutput - The return type for the assessNotificationRelevance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessNotificationRelevanceInputSchema = z.object({
  notificationTitle: z.string().describe('The title of the notification.'),
  notificationMessage: z.string().describe('The message body of the notification.'),
  userProfile: z.object({
    id: z.string().describe('The unique identifier of the user.'),
    email: z.string().email().describe('The email address of the user.'),
    fullName: z.string().describe('The full name of the user.'),
    role: z.enum(['admin', 'resident']).describe('The role of the user.'),
    phone: z.string().optional().describe('The phone number of the user.'),
    interiorNumber: z.number().int().min(1).max(8).describe('The interior number of the user.'),
    houseNumber: z.string().describe('The house number of the user.'),
  }).describe('The profile information of the user.'),
});
export type AssessNotificationRelevanceInput = z.infer<typeof AssessNotificationRelevanceInputSchema>;

const AssessNotificationRelevanceOutputSchema = z.object({
  isRelevant: z.boolean().describe('Whether the notification is relevant to the user.'),
  reason: z.string().optional().describe('The reason why the notification is relevant or not relevant.'),
});
export type AssessNotificationRelevanceOutput = z.infer<typeof AssessNotificationRelevanceOutputSchema>;

export async function assessNotificationRelevance(input: AssessNotificationRelevanceInput): Promise<AssessNotificationRelevanceOutput> {
  return assessNotificationRelevanceFlow(input);
}

const assessNotificationRelevancePrompt = ai.definePrompt({
  name: 'assessNotificationRelevancePrompt',
  input: {schema: AssessNotificationRelevanceInputSchema},
  output: {schema: AssessNotificationRelevanceOutputSchema},
  prompt: `You are an AI assistant that determines whether a notification is relevant to a specific user.

Given the following notification and user profile, determine if the notification is relevant to the user.

Notification Title: {{{notificationTitle}}}
Notification Message: {{{notificationMessage}}}

User Profile:
ID: {{{userProfile.id}}}
Email: {{{userProfile.email}}}
Full Name: {{{userProfile.fullName}}}
Role: {{{userProfile.role}}}
Phone: {{{userProfile.phone}}}
Interior Number: {{{userProfile.interiorNumber}}}
House Number: {{{userProfile.houseNumber}}}

Respond with a JSON object that indicates whether the notification is relevant to the user (isRelevant: true or false) and provides a brief reason for your determination.
`,
});

const assessNotificationRelevanceFlow = ai.defineFlow(
  {
    name: 'assessNotificationRelevanceFlow',
    inputSchema: AssessNotificationRelevanceInputSchema,
    outputSchema: AssessNotificationRelevanceOutputSchema,
  },
  async input => {
    const {output} = await assessNotificationRelevancePrompt(input);
    return output!;
  }
);
