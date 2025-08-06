'use server';

/**
 * @fileOverview Generates a motivational Malayalam quote based on a selected mood.
 *
 * - generateMotivationQuote - A function that generates the quote.
 * - GenerateMotivationQuoteInput - The input type for the generateMotivationQuote function.
 * - GenerateMotivationQuoteOutput - The return type for the generateMotivationQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationQuoteInputSchema = z.object({
  mood: z.string().describe('The mood for which to generate a quote (e.g., happy, sad, hopeful).'),
});
export type GenerateMotivationQuoteInput = z.infer<typeof GenerateMotivationQuoteInputSchema>;

const GenerateMotivationQuoteOutputSchema = z.object({
  quote: z.string().describe('The generated Malayalam quote.'),
});
export type GenerateMotivationQuoteOutput = z.infer<typeof GenerateMotivationQuoteOutputSchema>;

export async function generateMotivationQuote(input: GenerateMotivationQuoteInput): Promise<GenerateMotivationQuoteOutput> {
  return generateMotivationQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationQuotePrompt',
  input: {schema: GenerateMotivationQuoteInputSchema},
  output: {schema: GenerateMotivationQuoteOutputSchema},
  prompt: `You are a quote generator. Give me one short Malayalam quote based on the following mood: {{{mood}}}.

The quote should be emotionally meaningful, 1-2 lines maximum, and written fully in Malayalam. Avoid repeating quotes.

Only return the quote, not any explanation or translation.`,
});

const generateMotivationQuoteFlow = ai.defineFlow(
  {
    name: 'generateMotivationQuoteFlow',
    inputSchema: GenerateMotivationQuoteInputSchema,
    outputSchema: GenerateMotivationQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
