'use server';

import {
  generatePersonalizedLearningPath,
  PersonalizedLearningPathInput,
} from '@/ai/flows/personalized-learning-paths';
import {
  enhanceCourseDescription,
  EnhanceCourseDescriptionInput,
} from '@/ai/flows/course-description-enhancement';

export async function getPersonalizedPathAction(
  input: PersonalizedLearningPathInput
) {
  try {
    const result = await generatePersonalizedLearningPath(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate learning path.' };
  }
}

export async function enhanceDescriptionAction(
  input: EnhanceCourseDescriptionInput
) {
  try {
    const result = await enhanceCourseDescription(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to enhance description.' };
  }
}
