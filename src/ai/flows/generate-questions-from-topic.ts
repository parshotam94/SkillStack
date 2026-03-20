'use server';
/**
 * @fileOverview An AI assistant for administrators to generate a list of relevant questions for a given topic.
 *
 * - adminGenerateQuestionsFromTopic - A function that handles the question generation process.
 * - AdminGenerateQuestionsFromTopicInput - The input type for the adminGenerateQuestionsFromTopic function.
 * - AdminGenerateQuestionsFromTopicOutput - The return type for the adminGenerateQuestionsFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminGenerateQuestionsFromTopicInputSchema = z.object({
  topicName: z.string().describe('The name of the topic for which to generate questions.'),
});
export type AdminGenerateQuestionsFromTopicInput = z.infer<
  typeof AdminGenerateQuestionsFromTopicInputSchema
>;

const AdminGenerateQuestionsFromTopicOutputSchema = z.object({
  questions: z.array(z.string()).describe('A list of relevant questions generated for the topic.'),
});
export type AdminGenerateQuestionsFromTopicOutput = z.infer<
  typeof AdminGenerateQuestionsFromTopicOutputSchema
>;

export async function adminGenerateQuestionsFromTopic(
  input: AdminGenerateQuestionsFromTopicInput
): Promise<AdminGenerateQuestionsFromTopicOutput> {
  return generateQuestionsFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionsFromTopicPrompt',
  input: {schema: AdminGenerateQuestionsFromTopicInputSchema},
  output: {schema: AdminGenerateQuestionsFromTopicOutputSchema},
  prompt: `You are an AI assistant specialized in generating educational content.

Generate a list of 5-10 relevant and challenging questions for the following topic.
Ensure the questions cover various aspects and difficulty levels related to the topic.

Topic: {{{topicName}}}

Provide the output as a JSON array of strings, where each string is a question.`,
});

const generateQuestionsFromTopicFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFromTopicFlow',
    inputSchema: AdminGenerateQuestionsFromTopicInputSchema,
    outputSchema: AdminGenerateQuestionsFromTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
