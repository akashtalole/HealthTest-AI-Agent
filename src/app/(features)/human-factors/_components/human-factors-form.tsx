"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { runAnalyzeUiForHumanFactors } from "@/app/actions";
import type { AnalyzeUiForHumanFactorsOutput } from "@/ai/flows/analyze-ui-for-human-factors";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ListChecks, Loader2, ShieldAlert, UploadCloud } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
  uiDescription: z.string().min(10, "UI description must be at least 10 characters long."),
  regulatoryFrameworks: z.string().min(2, "Please specify at least one framework."),
  uiMockupDataUri: z.string().refine((data) => data.startsWith("data:image"), "Please upload a valid image."),
});

type FormData = z.infer<typeof formSchema>;

export function HumanFactorsForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeUiForHumanFactorsOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      uiDescription: "A medication administration screen for nurses. It shows patient details, the prescribed medication, dosage, and a confirmation button.",
      regulatoryFrameworks: "IEC 62366, FDA Human Factors Guidance",
      uiMockupDataUri: "",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        form.setError("uiMockupDataUri", { message: "File size must be less than 5MB." });
        return;
      }
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        form.setError("uiMockupDataUri", { message: "Only .jpg, .png, and .webp formats are supported." });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        form.setValue("uiMockupDataUri", base64String, { shouldValidate: true });
        setPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await runAnalyzeUiForHumanFactors(data);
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
          <CardTitle>Analyze UI/UX for Human Factors</CardTitle>
          <CardDescription>Upload a UI mockup and description to identify potential human error risks.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="uiMockupDataUri"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>UI Mockup</FormLabel>
                    <FormControl>
                      <div className="flex flex-col items-center justify-center w-full">
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                          {preview ? (
                             <div className="relative w-full h-full">
                                <Image src={preview} alt="UI Mockup Preview" layout="fill" objectFit="contain" className="rounded-lg"/>
                             </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 5MB)</p>
                            </div>
                          )}
                          <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept={ACCEPTED_IMAGE_TYPES.join(",")} />
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="uiDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>UI/UX Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the UI, its purpose, and intended user workflows..." {...field} />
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
                    <FormLabel>Applicable Frameworks</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., IEC 62366, FDA Human Factors Guidance" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze UI
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-4/5" />
                    <Skeleton className="h-8 w-full" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-4/5" />
                    <Skeleton className="h-8 w-full" />
                </CardContent>
            </Card>
        </div>
      )}

      {result && (
        <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-destructive" />Identified Risks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {result.identifiedRisks.map((risk, i) => <li key={i}>{risk}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ListChecks className="h-5 w-5 text-primary" />Recommended Tests</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {result.recommendedTests.map((test, i) => <li key={i}>{test}</li>)}
                </ul>
              </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
