'use server';

/**
 * @fileOverview A flow for generating customized introductions, descriptions, and summaries based on user-provided keywords.
 *
 * - aiWritingTool - A function that generates content based on provided keywords.
 * - AIWritingToolInput - The input type for the aiWritingTool function.
 * - AIWritingToolOutput - The return type for the aiWritingTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIWritingToolInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'A comma-separated list of keywords to base the generated content on.'
    ),
  contentType: z
    .enum(['introduction', 'description', 'summary'])
    .describe('The type of content to generate.'),
  tone: z
    .string()
    .optional()
    .describe('The tone of the generated content (e.g., professional, casual).'),
  length: z
    .string()
    .optional()
    .describe('The desired length of the generated content (e.g., short, medium, long).'),
});
export type AIWritingToolInput = z.infer<typeof AIWritingToolInputSchema>;

const AIWritingToolOutputSchema = z.object({
  content: z
    .string()
    .describe('The generated content based on the provided keywords.'),
});
export type AIWritingToolOutput = z.infer<typeof AIWritingToolOutputSchema>;

export async function aiWritingTool(input: AIWritingToolInput): Promise<AIWritingToolOutput> {
  return aiWritingToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWritingToolPrompt',
  input: {schema: AIWritingToolInputSchema},
  output: {schema: AIWritingToolOutputSchema},
  prompt: `You are a professional content writer specializing in creating portfolio content.

  Based on the provided keywords, generate a {{{contentType}}} with the following specifications:

  Keywords: {{{keywords}}}
  Tone: {{{tone}}}
  Length: {{{length}}}

  Content:`,
});

const aiWritingToolFlow = ai.defineFlow(
  {
    name: 'aiWritingToolFlow',
    inputSchema: AIWritingToolInputSchema,
    outputSchema: AIWritingToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
