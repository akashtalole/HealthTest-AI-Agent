import { ComplianceHarmonizationForm } from "./_components/compliance-harmonization-form";

export default function ComplianceHarmonizationPage() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-headline tracking-tighter sm:text-4xl">Multi-Regulatory Compliance Harmonizer</h1>
                <p className="mt-2 text-muted-foreground md:text-lg">Simultaneously validate against multiple regulatory frameworks and detect conflicts.</p>
            </div>
            <ComplianceHarmonizationForm />
        </div>
    );
}
