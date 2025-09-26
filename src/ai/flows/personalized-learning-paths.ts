// src/ai/flows/personalized-learning-paths.ts
'use server';

/**
 * @fileOverview Generates personalized learning paths for students based on their enrollment history and role.
 *
 * - generatePersonalizedLearningPath - A function that generates a personalized learning path for a student.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  studentId: z
    .string()
    .describe('The ID of the student for whom to generate the learning path.'),
  enrollmentHistory: z
    .array(z.string())
    .describe('The list of course IDs the student has enrolled in.'),
  studentRole: z
    .enum(['K-12', 'university', 'professional'])
    .describe('The role of the student (K-12, university, or professional).'),
});
export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z
    .array(z.string())
    .describe('A list of course IDs representing the personalized learning path.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the generated learning path.'),
});
export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const personalizedLearningPathPrompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an AI learning path generator. You will generate a personalized learning path for a student based on their enrollment history and role.

Student ID: {{{studentId}}}
Enrollment History: {{#if enrollmentHistory}}{{#each enrollmentHistory}}{{{this}}} {{/each}}{{else}}None{{/if}}
Student Role: {{{studentRole}}}

Based on this information, suggest a learning path (a list of course IDs) that will help the student improve their skills and advance their career. Explain your reasoning for choosing this learning path.

Return the learning path as a list of course IDs and the reasoning behind the learning path in the output fields.`,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await personalizedLearningPathPrompt(input);
    return output!;
  }
);
