'use server';
/**
 * @fileOverview This file implements a Genkit flow to summarize betting promotions.
 *
 * - smartPromotionSummarizer - A function that summarizes betting promotions.
 * - SmartPromotionSummarizerInput - The input type for the smartPromotionSummarizer function.
 * - SmartPromotionSummarizerOutput - The return type for the smartPromotionSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartPromotionSummarizerInputSchema = z.object({
  promotionText: z
    .string()
    .describe('The raw text content of the betting promotion to be summarized.'),
  bettingHouseName: z
    .string()
    .describe('The name of the betting house offering this promotion.'),
});
export type SmartPromotionSummarizerInput = z.infer<
  typeof SmartPromotionSummarizerInputSchema
>;

const SmartPromotionSummarizerOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'An easy-to-understand summary of the promotion, highlighting key benefits, eligibility, and how to claim it.'
    ),
  keyTerms: z
    .array(z.string())
    .describe(
      'A list of critical terms, conditions, or restrictions associated with the promotion (e.g., minimum deposit, wagering requirements, expiry date).'
    ),
});
export type SmartPromotionSummarizerOutput = z.infer<
  typeof SmartPromotionSummarizerOutputSchema
>;

export async function smartPromotionSummarizer(
  input: SmartPromotionSummarizerInput
): Promise<SmartPromotionSummarizerOutput> {
  return smartPromotionSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartPromotionSummarizerPrompt',
  input: {schema: SmartPromotionSummarizerInputSchema},
  output: {schema: SmartPromotionSummarizerOutputSchema},
  prompt: `You are an expert in analyzing and summarizing betting promotions from various betting houses.
Your task is to take the provided raw promotion text and the name of the betting house, then create a concise, easy-to-understand summary.

In your summary, focus on:
- The main benefits for the user.
- Any crucial requirements for eligibility or claiming the promotion.
- Key terms or conditions that users must be aware of (e.g., wagering requirements, minimum odds, expiry dates).

Ensure the output is strictly in the requested JSON format, covering the 'summary' and 'keyTerms' fields.

Betting House: {{{bettingHouseName}}}
Promotion Text:
{{{promotionText}}}`,
});

const smartPromotionSummarizerFlow = ai.defineFlow(
  {
    name: 'smartPromotionSummarizerFlow',
    inputSchema: SmartPromotionSummarizerInputSchema,
    outputSchema: SmartPromotionSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
