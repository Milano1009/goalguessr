"use server";

import { revalidatePath } from "next/cache";
import { getPredictionInsights as getPredictionInsightsFlow, type PredictionInsightsInput } from "@/ai/flows/prediction-insights";

export type Prediction = "HOME_WIN" | "AWAY_WIN" | "DRAW";

export async function recordPrediction(matchId: string, prediction: Prediction) {
  // In a real app, this would write to a database like Firestore.
  // For this demo, we'll just log it to the server console.
  console.log("Prediction Recorded:", {
    matchId,
    prediction,
    timestamp: new Date().toISOString(),
  });

  // Revalidate path if needed, though for this client-side state change it's not essential.
  // revalidatePath('/play');

  return { success: true, matchId, prediction };
}


export async function fetchPredictionInsights(input: Omit<PredictionInsightsInput, 'userPredictionHistory' | 'currentTeamForm'>) {
    // In a real app, user history and team form would be fetched from a database.
    const fullInput: PredictionInsightsInput = {
        ...input,
        userPredictionHistory: "3 correct predictions, 2 incorrect predictions in the last 5 matches.",
        currentTeamForm: `${input.homeTeam} has won 3 of their last 5 games. ${input.awayTeam} is on a 2-game winning streak.`
    }

    try {
        const result = await getPredictionInsightsFlow(fullInput);
        if (!result.insights) {
             return { error: 'Could not generate an insight. The model may be unavailable.' };
        }
        return { insights: result.insights };
    } catch (error) {
        console.error("Error fetching AI prediction insights:", error);
        return { error: 'An unexpected error occurred while fetching insights.' };
    }
}
