import { AdversarialTestingForm } from "./_components/adversarial-testing-form";

export default function AdversarialTestingPage() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-headline tracking-tighter sm:text-4xl">Adversarial Safety Test Generation</h1>
                <p className="mt-2 text-muted-foreground md:text-lg">Generates tests that actively try to cause system failures in safety-critical ways.</p>
            </div>
            <AdversarialTestingForm />
        </div>
    );
}
