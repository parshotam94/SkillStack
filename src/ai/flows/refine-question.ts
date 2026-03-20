'use server';
/**
 * @fileOverview An AI assistant for refining questions.
 *
 * - refineQuestion - A function that handles the question refinement process.
 * - RefineQuestionInput - The input type for the refineQuestion function.
 * - RefineQuestionOutput - The return type for the refineQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineQuestionInputSchema = z.object({
  question: z.string().describe('The original question to be refined.'),
  topic: z.string().optional().describe('The topic of the question, if available.'),
  pattern: z.string().optional().describe('The pattern associated with the question, if available.'),
});
export type RefineQuestionInput = z.infer<typeof RefineQuestionInputSchema>;

const RefineQuestionOutputSchema = z.object({
  alternativePhrasings: z.array(z.string()).describe('A list of alternative ways to phrase the original question.'),
  hints: z.array(z.string()).describe('A list of hints that could help solve the question.'),
  followUpQuestions: z.array(z.string()).describe('A list of follow-up questions that could deepen understanding or explore related concepts.'),
});
export type RefineQuestionOutput = z.infer<typeof RefineQuestionOutputSchema>;

export async function refineQuestion(input: RefineQuestionInput): Promise<RefineQuestionOutput> {
  return refineQuestionFlow(input);
}

const refineQuestionPrompt = ai.definePrompt({
  name: 'refineQuestionPrompt',
  input: {schema: RefineQuestionInputSchema},
  output: {schema: RefineQuestionOutputSchema},
  prompt: `You are an AI assistant specialized in educational content creation. Your task is to help refine a given question by suggesting alternative phrasings, useful hints, and relevant follow-up questions.

Original Question: "{{{question}}}"
{{#if topic}}
Topic: "{{{topic}}}"
{{/if}}
{{#if pattern}}
Pattern: "{{{pattern}}}"
{{/if}}

Please provide:
1. Alternative phrasings for the original question.
2. Hints that would guide a user without directly giving away the answer.
3. Follow-up questions that extend the learning or explore related concepts.

Format your response as a JSON object with three keys: "alternativePhrasings", "hints", and "followUpQuestions". Each key should contain an array of strings.

Example Output:
{
  "alternativePhrasings": [
    "What is the capital of France?",
    "Can you name the city that serves as France's capital?"
  ],
  "hints": [
    "It's a major European city.",
    "Known for its iconic tower."
  ],
  "followUpQuestions": [
    "What are some other major cities in France?",
    "Who designed the Eiffel Tower?"
  ]
}
`,
});

const refineQuestionFlow = ai.defineFlow(
  {
    name: 'refineQuestionFlow',
    inputSchema: RefineQuestionInputSchema,
    outputSchema: RefineQuestionOutputSchema,
  },
  async (input) => {
    const {output} = await refineQuestionPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate question refinement suggestions.');
    }
    return output;
  }
);
