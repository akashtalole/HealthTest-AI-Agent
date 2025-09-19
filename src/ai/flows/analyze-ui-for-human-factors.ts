'use server';
/**
 * @fileOverview Analyzes UI/UX for human error potential and generates appropriate tests.
 *
 * - analyzeUiForHumanFactors - A function that handles the UI analysis and test generation process.
 * - AnalyzeUiForHumanFactorsInput - The input type for the analyzeUiForHumanFactors function.
 * - AnalyzeUiForHumanFactorsOutput - The return type for the analyzeUiForHumanFactors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUiForHumanFactorsInputSchema = z.object({
  uiDescription: z
    .string()
    .describe('Detailed description of the UI/UX, including intended user workflows.'),
  uiMockupDataUri: z
    .string()
    .describe(
      "A data URI of the UI mockup image.  Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  regulatoryFrameworks: z
    .string()
    .describe(
      'A comma separated list of regulatory frameworks to consider, e.g., FDA 21 CFR Part 820, EU MDR, ISO 13485.'
    ),
});
export type AnalyzeUiForHumanFactorsInput = z.infer<
  typeof AnalyzeUiForHumanFactorsInputSchema
>;

const AnalyzeUiForHumanFactorsOutputSchema = z.object({
  identifiedRisks: z.array(z.string()).describe('List of potential human error risks identified in the UI/UX.'),
  recommendedTests: z
    .array(z.string())
    .describe('List of recommended tests to mitigate the identified risks.'),
});
export type AnalyzeUiForHumanFactorsOutput = z.infer<
  typeof AnalyzeUiForHumanFactorsOutputSchema
>;

export async function analyzeUiForHumanFactors(
  input: AnalyzeUiForHumanFactorsInput
): Promise<AnalyzeUiForHumanFactorsOutput> {
  return analyzeUiForHumanFactorsFlow(input);
}

const analyzeUiPrompt = ai.definePrompt({
  name: 'analyzeUiPrompt',
  input: {schema: AnalyzeUiForHumanFactorsInputSchema},
  output: {schema: AnalyzeUiForHumanFactorsOutputSchema},
  prompt: `You are an expert in human factors and usability testing, especially in the context of medical devices and healthcare software.

You will analyze the provided UI/UX description and mockup, considering the specified regulatory frameworks, to identify potential human error risks and recommend appropriate tests.

Regulatory Frameworks: {{{regulatoryFrameworks}}}

UI/UX Description: {{{uiDescription}}}
UI Mockup: {{media url=uiMockupDataUri}}

Based on the above information, identify potential human error risks and generate a list of tests to address these risks. Focus on aspects such as cognitive load, user fatigue, emergency scenarios, and accessibility.
`,
});

const analyzeUiForHumanFactorsFlow = ai.defineFlow(
  {
    name: 'analyzeUiForHumanFactorsFlow',
    inputSchema: AnalyzeUiForHumanFactorsInputSchema,
    outputSchema: AnalyzeUiForHumanFactorsOutputSchema,
  },
  async input => {
    const {output} = await analyzeUiPrompt(input);
    return output!;
  }
);
