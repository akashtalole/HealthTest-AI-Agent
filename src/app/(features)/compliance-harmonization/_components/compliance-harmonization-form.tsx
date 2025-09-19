"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { runValidateMultiRegulatoryCompliance } from "@/app/actions";
import type { ValidateMultiRegulatoryComplianceOutput } from "@/ai/flows/validate-multi-regulatory-compliance";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  regulatoryFrameworks: z.array(z.string()).min(1, "At least one framework is required."),
  inputData: z.string().min(10, "Input data must be at least 10 characters long."),
});

type FormData = z.infer<typeof formSchema>;

export function ComplianceHarmonizationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ValidateMultiRegulatoryComplianceOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      regulatoryFrameworks: ["FDA 21 CFR Part 820", "EU MDR", "ISO 13485"],
      inputData: "System Requirement: All user actions must be logged to an immutable audit trail. The audit trail must be reviewed weekly by a quality assurance officer.",
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await runValidateMultiRegulatoryCompliance(data);
      setResult(response);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Validate Compliance</CardTitle>
          <CardDescription>Enter data and select frameworks to generate a cross-compliance report.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="regulatoryFrameworks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Regulatory Frameworks (comma-separated)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., FDA 21 CFR Part 820, EU MDR"
                        {...field}
                        onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
                        value={field.value.join(', ')}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="inputData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data to Validate</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your requirement, user story, or system specification here..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/3" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Compliance Report</CardTitle>
            <CardDescription>An analysis of the provided data against the selected regulatory frameworks.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg text-sm text-muted-foreground whitespace-pre-wrap font-sans">
                {result.complianceReport}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
