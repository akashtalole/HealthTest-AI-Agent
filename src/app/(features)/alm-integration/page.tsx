import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, Zap } from "lucide-react";

export default function ALMIntegrationPage() {
    return (
        <div className="w-full max-w-4xl mx-auto">
             <div className="mb-8 text-center">
                <h1 className="text-3xl font-headline tracking-tighter sm:text-4xl">ALM Integration</h1>
                <p className="mt-2 text-muted-foreground md:text-lg">Connect HealthTest AI with your existing Application Lifecycle Management tools.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Link className="h-6 w-6" /> Connect Your Tools</CardTitle>
                    <CardDescription>
                        This feature demonstrates the capability of HealthTest AI to integrate with enterprise ALM tools like Jira, Polarion, and Azure DevOps.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        In a full implementation, you would be able to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Import requirements directly from your ALM tool.</li>
                        <li>Push generated test cases, scripts, and reports back to your tool.</li>
                        <li>Maintain regulatory traceability from requirement to test case.</li>
                        <li>Trigger AI test generation automatically on requirement changes.</li>
                    </ul>
                    <div className="flex items-center p-4 bg-muted rounded-lg">
                        <Zap className="h-5 w-5 mr-3 text-primary" />
                        <p className="text-sm text-primary-foreground">
                            This page is a placeholder to represent the integration capabilities outlined in the platform architecture.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
