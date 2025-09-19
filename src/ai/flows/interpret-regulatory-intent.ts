'use server';

/**
 * @fileOverview An AI agent that interprets the intent behind regulations.
 *
 * - interpretRegulatoryIntent - A function that interprets the intent behind a regulation.
 * - InterpretRegulatoryIntentInput - The input type for the interpretRegulatoryIntent function.
 * - InterpretRegulatoryIntentOutput - The return type for the interpretRegulatoryIntent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretRegulatoryIntentInputSchema = z.object({
  requirementText: z
    .string()
    .describe('The text of the regulatory requirement to interpret.'),
  regulatoryFrameworks: z
    .string()
    .describe('The regulatory frameworks relevant to the requirement.'),
  safetyImplications: z
    .boolean()
    .describe(
      'Whether the requirement has safety implications for the system.'
    ),
});
export type InterpretRegulatoryIntentInput = z.infer<
  typeof InterpretRegulatoryIntentInputSchema
>;

const InterpretRegulatoryIntentOutputSchema = z.object({
  intent: z.string().describe('The intent behind the regulatory requirement.'),
  risk: z.string().describe('The potential risks associated with non-compliance.'),
  testImplications: z
    .string()
    .describe('The implications for testing the requirement.'),
});
export type InterpretRegulatoryIntentOutput = z.infer<
  typeof InterpretRegulatoryIntentOutputSchema
>;

export async function interpretRegulatoryIntent(
  input: InterpretRegulatoryIntentInput
): Promise<InterpretRegulatoryIntentOutput> {
  return interpretRegulatoryIntentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretRegulatoryIntentPrompt',
  input: {schema: InterpretRegulatoryIntentInputSchema},
  output: {schema: InterpretRegulatoryIntentOutputSchema},
  prompt: `You are an expert regulatory consultant specializing in interpreting the intent behind regulations.

You will use this information to determine the underlying intent of the regulation, the potential risks associated with non-compliance, and the implications for testing the requirement.

Requirement Text: {{{requirementText}}}
Regulatory Frameworks: {{{regulatoryFrameworks}}}
Safety Implications: {{#if safetyImplications}}Yes{{else}}No{{/if}}

Intent:
Risk:
Test Implications: `,
});

const interpretRegulatoryIntentFlow = ai.defineFlow(
  {
    name: 'interpretRegulatoryIntentFlow',
    inputSchema: InterpretRegulatoryIntentInputSchema,
    outputSchema: InterpretRegulatoryIntentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
