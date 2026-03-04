import { AssessmentForm } from "@/components/assessment/assessment-form"

export default function AssessmentPage() {
    return (
        <div className="container py-10 md:py-20 mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">PCOS Risk Assessment</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Complete this comprehensive questionnaire. Our predictive AI model will analyze your profile and generate a detailed health insights dashboard.
                </p>
            </div>

            <AssessmentForm />
        </div>
    )
}
