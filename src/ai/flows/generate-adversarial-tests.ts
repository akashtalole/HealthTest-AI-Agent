'use server';
/**
 * @fileOverview An adversarial test generation AI agent.
 *
 * - generateAdversarialTests - A function that handles the generation of adversarial tests.
 * - GenerateAdversarialTestsInput - The input type for the generateAdversarialTests function.
 * - GenerateAdversarialTestsOutput - The return type for the generateAdversarialTests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdversarialTestsInputSchema = z.object({
  systemDescription: z.string().describe('A description of the system to be tested.'),
  regulatoryFrameworks: z
    .array(z.string())
    .describe('The regulatory frameworks that apply to the system.'),
  potentialRisks: z.string().describe('Potential risks associated with the system.'),
});
export type GenerateAdversarialTestsInput = z.infer<
  typeof GenerateAdversarialTestsInputSchema
>;

const GenerateAdversarialTestsOutputSchema = z.object({
  adversarialTests: z
    .array(z.string())
    .describe('A list of adversarial test scenarios.'),
});
export type GenerateAdversarialTestsOutput = z.infer<
  typeof GenerateAdversarialTestsOutputSchema
>;

export async function generateAdversarialTests(
  input: GenerateAdversarialTestsInput
): Promise<GenerateAdversarialTestsOutput> {
  return generateAdversarialTestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdversarialTestsPrompt',
  input: {schema: GenerateAdversarialTestsInputSchema},
  output: {schema: GenerateAdversarialTestsOutputSchema},
  prompt: `You are an expert safety engineer specializing in generating adversarial test cases for healthcare software.

You will use the following information to generate a list of adversarial test scenarios that actively try to cause system failures in safety-critical ways.

System Description: {{{systemDescription}}}
Regulatory Frameworks: {{#each regulatoryFrameworks}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Potential Risks: {{{potentialRisks}}}

Generate a diverse set of test scenarios that simulate malicious user behavior, test for "creative compliance" scenarios, generate worst-case emergency situations, and validate graceful degradation under failure.

Each test scenario should be a detailed description of the steps taken to cause the failure.

Return a JSON array of test scenarios.

`,
});

const generateAdversarialTestsFlow = ai.defineFlow(
  {
    name: 'generateAdversarialTestsFlow',
    inputSchema: GenerateAdversarialTestsInputSchema,
    outputSchema: GenerateAdversarialTestsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
