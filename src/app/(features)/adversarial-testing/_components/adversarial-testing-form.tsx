"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { runGenerateAdversarialTests } from "@/app/actions";
import type { GenerateAdversarialTestsOutput } from "@/ai/flows/generate-adversarial-tests";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  systemDescription: z.string().min(10, "System description must be at least 10 characters long."),
  regulatoryFrameworks: z.array(z.string()).min(1, "At least one framework is required."),
  potentialRisks: z.string().min(10, "Potential risks must be at least 10 characters long."),
});

type FormData = z.infer<typeof formSchema>;

export function AdversarialTestingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateAdversarialTestsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      systemDescription: "A cloud-based electronic health record (EHR) system with a patient portal.",
      regulatoryFrameworks: ["HIPAA", "FDA 21 CFR Part 11"],
      potentialRisks: "Unauthorized access to patient data, data corruption, incorrect dosage information displayed.",
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await runGenerateAdversarialTests(data);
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
          <CardTitle>Generate Adversarial Tests</CardTitle>
          <CardDescription>Describe your system to generate test scenarios that probe for safety-critical weaknesses.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="systemDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>System Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the system to be tested..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="regulatoryFrameworks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Regulatory Frameworks (comma-separated)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g., HIPAA, GDPR" 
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
                name="potentialRisks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Potential Risks</FormLabel>
                    <FormControl>
                      <Textarea placeholder="List potential risks associated with the system..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Tests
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
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      )}

      {result && result.adversarialTests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Test Scenarios</CardTitle>
            <CardDescription>A list of adversarial test scenarios designed to actively cause system failures in safety-critical ways.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {result.adversarialTests.map((test, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>Test Scenario {index + 1}</AccordionTrigger>
                  <AccordionContent className="whitespace-pre-wrap text-muted-foreground">
                    {test}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
