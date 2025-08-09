'use server';

/**
 * @fileOverview Provides AI-powered insights for soccer match predictions.
 *
 * - getPredictionInsights - A function that generates prediction insights.
 * - PredictionInsightsInput - The input type for the getPredictionInsights function.
 * - PredictionInsightsOutput - The return type for the getPredictionInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictionInsightsInputSchema = z.object({
  matchId: z.string().describe('The ID of the soccer match.'),
  homeTeam: z.string().describe('The name of the home team.'),
  awayTeam: z.string().describe('The name of the away team.'),
  userPredictionHistory: z
    .string()
    .describe(
      'A summary of the users prediction history, including number of correct and incorrect predictions.'
    ),
  currentTeamForm: z
    .string()
    .describe(
      'A summary of the current form of both teams, including recent win/loss record and any injuries.'
    ),
});
export type PredictionInsightsInput = z.infer<typeof PredictionInsightsInputSchema>;

const PredictionInsightsOutputSchema = z.object({
  insights: z
    .string()
    .describe(
      'AI-generated insights to help the user make a more informed prediction.'
    ),
});
export type PredictionInsightsOutput = z.infer<typeof PredictionInsightsOutputSchema>;

export async function getPredictionInsights(
  input: PredictionInsightsInput
): Promise<PredictionInsightsOutput> {
  return predictionInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictionInsightsPrompt',
  input: {schema: PredictionInsightsInputSchema},
  output: {schema: PredictionInsightsOutputSchema},
  prompt: `You are a sports analyst providing insights for soccer matches.

  Given the following information, provide a short, helpful insight to aid the user in making a prediction for the match.

  Match: {{homeTeam}} vs {{awayTeam}} (Match ID: {{matchId}})

  User Prediction History: {{userPredictionHistory}}

  Current Team Form: {{currentTeamForm}}

  Insight:`,
});

const predictionInsightsFlow = ai.defineFlow(
  {
    name: 'predictionInsightsFlow',
    inputSchema: PredictionInsightsInputSchema,
    outputSchema: PredictionInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
