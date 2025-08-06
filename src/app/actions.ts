"use server";

import { generateMotivationQuote } from "@/ai/flows/generate-motivation-quote";

export async function handleGenerateQuote(mood: string) {
  try {
    if (!mood || typeof mood !== 'string') {
      return {
        error: "Invalid mood provided.",
        quote: null,
      };
    }
    
    const result = await generateMotivationQuote({ mood });
    return {
      error: null,
      quote: result.quote,
    };
  } catch (error) {
    console.error(error);
    return {
      error: "Failed to generate quote. Please try again.",
      quote: null,
    };
  }
}
