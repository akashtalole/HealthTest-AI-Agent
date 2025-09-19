import { HumanFactorsForm } from "./_components/human-factors-form";

export default function HumanFactorsPage() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-headline tracking-tighter sm:text-4xl">Human Factors Intelligence</h1>
                <p className="mt-2 text-muted-foreground md:text-lg">Analyzes UI/UX for human error potential and generates appropriate tests.</p>
            </div>
            <HumanFactorsForm />
        </div>
    );
}
