'use server';

/**
 * @fileOverview A regulatory compliance validation AI agent.
 *
 * - validateMultiRegulatoryCompliance - A function that validates against multiple regulatory frameworks and detects conflicts.
 * - ValidateMultiRegulatoryComplianceInput - The input type for the validateMultiRegulatoryCompliance function.
 * - ValidateMultiRegulatoryComplianceOutput - The return type for the validateMultiRegulatoryCompliance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateMultiRegulatoryComplianceInputSchema = z.object({
  regulatoryFrameworks: z
    .array(z.string())
    .describe('A list of regulatory frameworks to validate against.'),
  inputData: z.string().describe('The data to validate against the regulatory frameworks.'),
});
export type ValidateMultiRegulatoryComplianceInput = z.infer<
  typeof ValidateMultiRegulatoryComplianceInputSchema
>;

const ValidateMultiRegulatoryComplianceOutputSchema = z.object({
  complianceReport: z.string().describe('A report detailing the compliance status for each regulatory framework, including any conflicts detected.'),
});
export type ValidateMultiRegulatoryComplianceOutput = z.infer<
  typeof ValidateMultiRegulatoryComplianceOutputSchema
>;

export async function validateMultiRegulatoryCompliance(
  input: ValidateMultiRegulatoryComplianceInput
): Promise<ValidateMultiRegulatoryComplianceOutput> {
  return validateMultiRegulatoryComplianceFlow(input);
}

const validateMultiRegulatoryCompliancePrompt = ai.definePrompt({
  name: 'validateMultiRegulatoryCompliancePrompt',
  input: {schema: ValidateMultiRegulatoryComplianceInputSchema},
  output: {schema: ValidateMultiRegulatoryComplianceOutputSchema},
  prompt: `You are a regulatory compliance expert. Your task is to validate the provided data against multiple regulatory frameworks and detect any conflicts.

Regulatory Frameworks: {{regulatoryFrameworks}}

Data to Validate: {{inputData}}

Generate a comprehensive compliance report detailing the compliance status for each framework and highlighting any conflicts.`,
});

const validateMultiRegulatoryComplianceFlow = ai.defineFlow(
  {
    name: 'validateMultiRegulatoryComplianceFlow',
    inputSchema: ValidateMultiRegulatoryComplianceInputSchema,
    outputSchema: ValidateMultiRegulatoryComplianceOutputSchema,
  },
  async input => {
    const {output} = await validateMultiRegulatoryCompliancePrompt(input);
    return output!;
  }
);
