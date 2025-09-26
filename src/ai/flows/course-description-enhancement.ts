// This is a server-side file!
'use server';

/**
 * @fileOverview Enhances course descriptions using AI-driven suggestions based on student engagement data.
 *
 * - enhanceCourseDescription - A function that enhances a course description.
 * - EnhanceCourseDescriptionInput - The input type for the enhanceCourseDescription function.
 * - EnhanceCourseDescriptionOutput - The return type for the enhanceCourseDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceCourseDescriptionInputSchema = z.object({
  courseTitle: z.string().describe('The title of the course.'),
  currentDescription: z.string().describe('The current description of the course.'),
  studentEngagementData: z
    .string()
    .describe(
      'Student engagement data from similar courses, including completion rates, reviews, and forum activity.'
    ),
});
export type EnhanceCourseDescriptionInput = z.infer<
  typeof EnhanceCourseDescriptionInputSchema
>;

const EnhanceCourseDescriptionOutputSchema = z.object({
  enhancedDescription: z
    .string()
    .describe('The enhanced course description based on AI suggestions.'),
});
export type EnhanceCourseDescriptionOutput = z.infer<
  typeof EnhanceCourseDescriptionOutputSchema
>;

export async function enhanceCourseDescription(
  input: EnhanceCourseDescriptionInput
): Promise<EnhanceCourseDescriptionOutput> {
  return enhanceCourseDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceCourseDescriptionPrompt',
  input: {schema: EnhanceCourseDescriptionInputSchema},
  output: {schema: EnhanceCourseDescriptionOutputSchema},
  prompt: `You are an expert in crafting engaging course descriptions.

  Based on the current course description and student engagement data from similar courses, provide an enhanced course description that will attract more students and improve course satisfaction.

  Course Title: {{{courseTitle}}}
  Current Description: {{{currentDescription}}}
  Student Engagement Data: {{{studentEngagementData}}}

  Enhanced Description:`, // Ensure the prompt returns only the enhanced description
});

const enhanceCourseDescriptionFlow = ai.defineFlow(
  {
    name: 'enhanceCourseDescriptionFlow',
    inputSchema: EnhanceCourseDescriptionInputSchema,
    outputSchema: EnhanceCourseDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      enhancedDescription: output!.enhancedDescription,
    };
  }
);
