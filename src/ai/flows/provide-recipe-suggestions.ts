'use server';

/**
 * @fileOverview A recipe suggestion AI agent based on expiring food items.
 *
 * - provideRecipeSuggestions - A function that provides recipe suggestions.
 * - ProvideRecipeSuggestionsInput - The input type for the provideRecipeSuggestions function.
 * - ProvideRecipeSuggestionsOutput - The return type for the provideRecipeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideRecipeSuggestionsInputSchema = z.object({
  expiringFoodItems: z
    .array(z.string())
    .describe('A list of food items that are expiring soon.'),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences for recipe suggestions.'),
});
export type ProvideRecipeSuggestionsInput = z.infer<
  typeof ProvideRecipeSuggestionsInputSchema
>;

const ProvideRecipeSuggestionsOutputSchema = z.object({
  recipes: z.array(z.string()).describe('A list of recipe suggestions.'),
});
export type ProvideRecipeSuggestionsOutput = z.infer<
  typeof ProvideRecipeSuggestionsOutputSchema
>;

export async function provideRecipeSuggestions(
  input: ProvideRecipeSuggestionsInput
): Promise<ProvideRecipeSuggestionsOutput> {
  return provideRecipeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRecipeSuggestionsPrompt',
  input: {schema: ProvideRecipeSuggestionsInputSchema},
  output: {schema: ProvideRecipeSuggestionsOutputSchema},
  prompt: `You are a recipe suggestion expert.

  Based on the following list of expiring food items:
  {{#each expiringFoodItems}}
  - {{{this}}}
  {{/each}}

  And these user preferences (if any):
  {{userPreferences}}

  Suggest a list of recipes that utilize these ingredients to reduce food waste.
  Recipes:
  `, // Removed conditional since an empty array is valid input.
});

const provideRecipeSuggestionsFlow = ai.defineFlow(
  {
    name: 'provideRecipeSuggestionsFlow',
    inputSchema: ProvideRecipeSuggestionsInputSchema,
    outputSchema: ProvideRecipeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
