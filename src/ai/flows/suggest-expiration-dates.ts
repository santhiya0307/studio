'use server';

/**
 * @fileOverview A flow that suggests expiration dates for newly added food items.
 *
 * - suggestExpirationDates - A function that suggests expiration dates for food items.
 * - SuggestExpirationDatesInput - The input type for the suggestExpirationDates function.
 * - SuggestExpirationDatesOutput - The return type for the suggestExpirationDates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestExpirationDatesInputSchema = z.object({
  foodItemName: z.string().describe('The name of the food item.'),
});
export type SuggestExpirationDatesInput = z.infer<
  typeof SuggestExpirationDatesInputSchema
>;

const SuggestExpirationDatesOutputSchema = z.object({
  suggestedExpirationDate: z
    .string()
    .describe(
      'The suggested expiration date for the food item in ISO 8601 format (YYYY-MM-DD).'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested expiration date, including factors like storage conditions and typical shelf life.'
    ),
});
export type SuggestExpirationDatesOutput = z.infer<
  typeof SuggestExpirationDatesOutputSchema
>;

export async function suggestExpirationDates(
  input: SuggestExpirationDatesInput
): Promise<SuggestExpirationDatesOutput> {
  return suggestExpirationDatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestExpirationDatesPrompt',
  input: {schema: SuggestExpirationDatesInputSchema},
  output: {schema: SuggestExpirationDatesOutputSchema},
  prompt: `You are a helpful assistant that suggests expiration dates for food items.

  Based on your knowledge of food storage and common expiration dates, suggest an expiration date for the following food item:

  Food Item Name: {{{foodItemName}}}

  Consider factors such as typical shelf life, storage conditions, and whether the item is fresh, processed, or packaged.

  Provide the suggested expiration date in ISO 8601 format (YYYY-MM-DD) and explain your reasoning.

  Output:
  `,
});

const suggestExpirationDatesFlow = ai.defineFlow(
  {
    name: 'suggestExpirationDatesFlow',
    inputSchema: SuggestExpirationDatesInputSchema,
    outputSchema: SuggestExpirationDatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
