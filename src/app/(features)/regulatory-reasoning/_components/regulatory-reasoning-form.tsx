"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { runInterpretRegulatoryIntent } from "@/app/actions";
import type { InterpretRegulatoryIntentOutput } from "@/ai/flows/interpret-regulatory-intent";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { BrainCircuit, FileText, Loader2, ShieldAlert, TestTube2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  requirementText: z.string().min(10, "Requirement text must be at least 10 characters long."),
  regulatoryFrameworks: z.string().min(2, "Please specify at least one framework (e.g., FDA 21 CFR Part 820)."),
  safetyImplications: z.boolean().default(false),
});

type FormData = z.infer<typeof formSchema>;

export function RegulatoryReasoningForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<InterpretRegulatoryIntentOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      requirementText: "",
      regulatoryFrameworks: "FDA 21 CFR Part 820, GDPR, HIPAA",
      safetyImplications: true,
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await runInterpretRegulatoryIntent(data);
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
          <CardTitle>Analyze Regulatory Requirement</CardTitle>
          <CardDescription>Enter the details of a regulatory requirement to analyze its underlying intent.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="requirementText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requirement Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Patient data must be encrypted at rest..."
                        className="min-h-[120px]"
                        {...field}
                      />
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
                    <FormLabel>Regulatory Frameworks</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., FDA_21CFR820, GDPR, HIPAA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="safetyImplications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel>Safety Implications</FormLabel>
                      <p className="text-sm text-muted-foreground">Does this requirement have direct safety implications for the system?</p>
                    </div>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze Intent
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
         <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-12 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-12 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </CardContent>
         </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Result</CardTitle>
            <CardDescription>The AI's interpretation of the regulatory requirement.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-primary" />Intent</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.intent}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-destructive" />Risk</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.risk}</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2"><TestTube2 className="h-5 w-5 text-accent" />Test Implications</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.testImplications}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
