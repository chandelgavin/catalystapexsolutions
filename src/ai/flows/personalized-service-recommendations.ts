'use server';

/**
 * @fileOverview An AI agent that analyzes user queries and recommends personalized logistics services.
 *
 * - getPersonalizedRecommendations - A function that handles the recommendation process.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  query: z
    .string()
    .describe('The user query from the contact form.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.string().describe('A list of recommended logistics services.')
  ).describe('A list of services tailored to the user query.')
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedServiceRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedServiceRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI-powered logistics consultant for Catalyst Apex Solutions.
  Your task is to analyze the user's query and recommend the most relevant logistics services.
  The available services are: sourcing, warehousing, import, and export.

  Query: {{{query}}}

  Based on the query, provide a list of recommended services that would best address the user's needs.
  Format your response as a JSON object containing a 'recommendations' field, which is an array of strings.
  For example: { "recommendations": ["sourcing", "import"] }`,
});

const personalizedServiceRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedServiceRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
