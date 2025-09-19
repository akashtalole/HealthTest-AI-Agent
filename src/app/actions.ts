"use server";

import {
  generateAdversarialTests,
  type GenerateAdversarialTestsInput,
  type GenerateAdversarialTestsOutput,
} from "@/ai/flows/generate-adversarial-tests";
import {
  analyzeUiForHumanFactors,
  type AnalyzeUiForHumanFactorsInput,
  type AnalyzeUiForHumanFactorsOutput,
} from "@/ai/flows/analyze-ui-for-human-factors";
import {
  validateMultiRegulatoryCompliance,
  type ValidateMultiRegulatoryComplianceInput,
  type ValidateMultiRegulatoryComplianceOutput,
} from "@/ai/flows/validate-multi-regulatory-compliance";
import {
  interpretRegulatoryIntent,
  type InterpretRegulatoryIntentInput,
  type InterpretRegulatoryIntentOutput,
} from "@/ai/flows/interpret-regulatory-intent";

export async function runInterpretRegulatoryIntent(
  input: InterpretRegulatoryIntentInput
): Promise<InterpretRegulatoryIntentOutput> {
  try {
    return await interpretRegulatoryIntent(input);
  } catch (error) {
    console.error(error);
    throw new Error("Failed to interpret regulatory intent.");
  }
}

export async function runGenerateAdversarialTests(
  input: GenerateAdversarialTestsInput
): Promise<GenerateAdversarialTestsOutput> {
  try {
    return await generateAdversarialTests(input);
  } catch (error) {
    console.error(error);
    throw new Error("Failed to generate adversarial tests.");
  }
}

export async function runValidateMultiRegulatoryCompliance(
  input: ValidateMultiRegulatoryComplianceInput
): Promise<ValidateMultiRegulatoryComplianceOutput> {
  try {
    return await validateMultiRegulatoryCompliance(input);
  } catch (error) {
    console.error(error);
    throw new Error("Failed to validate multi-regulatory compliance.");
  }
}

export async function runAnalyzeUiForHumanFactors(
  input: AnalyzeUiForHumanFactorsInput
): Promise<AnalyzeUiForHumanFactorsOutput> {
  try {
    return await analyzeUiForHumanFactors(input);
  } catch (error) {
    console.error(error);
    throw new Error("Failed to analyze UI for human factors.");
  }
}
