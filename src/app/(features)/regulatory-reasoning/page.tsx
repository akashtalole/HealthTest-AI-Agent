import { RegulatoryReasoningForm } from './_components/regulatory-reasoning-form';

export default function RegulatoryReasoningPage() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-headline tracking-tighter sm:text-4xl">Regulatory Cognitive Reasoning</h1>
                <p className="mt-2 text-muted-foreground md:text-lg">Leverage AI to understand the *intent* behind regulations, not just the text.</p>
            </div>
            <RegulatoryReasoningForm />
        </div>
    );
}
