"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Activity, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"

type FormData = {
    age: string; height: string; weight: string;
    cycleLength: string; irregularPeriods: string; heavyBleeding: string;
    acne: string; hairGrowth: string; weightGain: string; skinDarkening: string; hairThinning: string;
    fastFood: string; exercise: string; sleep: string; stress: string; dietPreference: string;
    fsh: string; lh: string; insulin: string; bp: string;
}

const initialForm: FormData = {
    age: "", height: "", weight: "",
    cycleLength: "", irregularPeriods: "", heavyBleeding: "",
    acne: "", hairGrowth: "", weightGain: "", skinDarkening: "", hairThinning: "",
    fastFood: "", exercise: "", sleep: "", stress: "", dietPreference: "",
    fsh: "", lh: "", insulin: "", bp: ""
}

const steps = [
    { id: "basic", title: "Basic Details" },
    { id: "menstrual", title: "Menstrual History" },
    { id: "symptoms", title: "Symptoms" },
    { id: "lifestyle", title: "Lifestyle Factors" },
    { id: "clinical", title: "Clinical Inputs" }
]

const ToggleGroup = ({ label, field, options, formData, updateForm }: { label: string, field: keyof FormData, options: { label: string, value: string }[], formData: FormData, updateForm: (f: keyof FormData, v: string) => void }) => (
    <div className="grid gap-2">
        <label className="text-sm font-medium leading-none">{label}</label>
        <div className="flex flex-wrap gap-2">
            {options.map(opt => (
                <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateForm(field, opt.value)}
                    className={`px-4 py-2 text-sm rounded-md border transition-colors ${formData[field] === opt.value
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background border-input hover:bg-accent hover:text-accent-foreground"
                        }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    </div>
)

const NumberInput = ({ label, field, placeholder, suffix, formData, updateForm }: { label: string, field: keyof FormData, placeholder: string, suffix?: string, formData: FormData, updateForm: (f: keyof FormData, v: string) => void }) => (
    <div className="grid gap-2">
        <label className="text-sm font-medium leading-none">{label}</label>
        <div className="relative flex items-center">
            <input
                type="number"
                placeholder={placeholder}
                value={formData[field]}
                onChange={(e) => updateForm(field, e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            {suffix && <span className="absolute right-3 text-sm text-muted-foreground">{suffix}</span>}
        </div>
    </div>
)

export function AssessmentForm() {
    const router = useRouter()
    const [currentStep, setCurrentStep] = React.useState(0)
    const [formData, setFormData] = React.useState<FormData>(initialForm)
    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const [isAnalyzing, setIsAnalyzing] = React.useState(false)
    const [analysisProgress, setAnalysisProgress] = React.useState(0)

    const updateForm = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const nextStep = () => {
        if (currentStep < steps.length - 1) setCurrentStep(prev => prev + 1)
    }

    const prevStep = () => {
        if (currentStep > 0) setCurrentStep(prev => prev - 1)
    }

    const submitForm = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            // Calculate BMI
            const w = parseFloat(formData.weight) || 0
            const h = parseFloat(formData.height) || 0
            const bmi = (w > 0 && h > 0) ? w / ((h / 100) ** 2) : 0

            // Helper to parse cycle length string to number
            let cLen = 28
            if (formData.cycleLength === 'short') cLen = 20
            else if (formData.cycleLength === 'long') cLen = 40

            const payload = {
                age: parseFloat(formData.age) || 0,
                weight: w,
                height: h,
                bmi: bmi,
                cycleLength: cLen,
                cycleRegularity: formData.irregularPeriods === 'no' ? 'regular' : 'irregular',
                symptoms: {
                    acne: formData.acne === 'yes',
                    hairGrowth: formData.hairGrowth === 'yes',
                    weightGain: formData.weightGain === 'yes',
                    skinDarkening: formData.skinDarkening === 'yes',
                    hairThinning: formData.hairThinning === 'yes'
                },
                lifestyle: {
                    fastFood: formData.fastFood === 'frequent' || formData.fastFood === 'occasional',
                    exercise: formData.exercise === 'high' || formData.exercise === 'low',
                    dietPreference: formData.dietPreference
                },
                clinical: {
                    fsh: parseFloat(formData.fsh) || 0,
                    lh: parseFloat(formData.lh) || 0,
                    bp: parseFloat(formData.bp) || 0
                }
            }

            const res = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (!res.ok) {
                const errData = await res.json();
                console.error("Prediction failed:", errData);
                alert("Prediction Failed: Please ensure all basic fields (Age, Weight, Height) are filled out.");
                setIsSubmitting(false)
                return;
            } else {
                const data = await res.json()
                localStorage.setItem('pcos_prediction', JSON.stringify({ ...data, bmi }))

                // Start Analyzing Animation
                setIsAnalyzing(true)
                let progress = 0
                const interval = setInterval(() => {
                    progress += 5
                    setAnalysisProgress(progress)
                    if (progress >= 100) {
                        clearInterval(interval)
                        router.push("/dashboard")
                    }
                }, 150)
            }
        } catch (error) {
            console.error("Error connecting to backend:", error)
            setIsSubmitting(false)
        }
    }


    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Basic Details</h2>
                        <div className="grid gap-6">
                            <NumberInput formData={formData} updateForm={updateForm} label="Age" field="age" placeholder="e.g. 24" suffix="years" />
                            <NumberInput formData={formData} updateForm={updateForm} label="Height" field="height" placeholder="e.g. 165" suffix="cm" />
                            <NumberInput formData={formData} updateForm={updateForm} label="Weight" field="weight" placeholder="e.g. 65" suffix="kg" />
                        </div>
                    </motion.div>
                )
            case 1:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Menstrual History</h2>
                        <div className="grid gap-6">
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Typical Cycle Length" field="cycleLength" options={[
                                { label: "< 21 days", value: "short" },
                                { label: "21-35 days (Normal)", value: "normal" },
                                { label: "> 35 days", value: "long" }
                            ]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Are your periods irregular?" field="irregularPeriods" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Do you experience heavy bleeding?" field="heavyBleeding" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                        </div>
                    </motion.div>
                )
            case 2:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Symptoms</h2>
                        <p className="text-sm text-muted-foreground mb-4">Select "Yes" if you have experienced these recently.</p>
                        <div className="grid gap-6">
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Severe Acne?" field="acne" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Excessive Body/Facial Hair Growth?" field="hairGrowth" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Unexplained Weight Gain?" field="weightGain" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Skin Darkening (Neck/Armpits)?" field="skinDarkening" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Hair Thinning?" field="hairThinning" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />
                        </div>
                    </motion.div>
                )
            case 3:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Lifestyle Factors</h2>
                        <div className="grid gap-6">
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Diet Preference" field="dietPreference" options={[
                                { label: "Vegetarian", value: "vegetarian" }, { label: "Non-Vegetarian", value: "non-vegetarian" }, { label: "Vegan", value: "vegan" }
                            ]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Fast Food Intake" field="fastFood" options={[
                                { label: "Rarely", value: "rare" }, { label: "Occasionally", value: "occasional" }, { label: "Frequently", value: "frequent" }
                            ]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Exercise Frequency" field="exercise" options={[
                                { label: "None", value: "none" }, { label: "1-2 times/wk", value: "low" }, { label: "3+ times/wk", value: "high" }
                            ]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Average Sleep" field="sleep" options={[
                                { label: "< 6 hours", value: "low" }, { label: "6-8 hours", value: "normal" }, { label: "> 8 hours", value: "high" }
                            ]} />
                            <ToggleGroup formData={formData} updateForm={updateForm} label="Stress Levels" field="stress" options={[
                                { label: "Low", value: "low" }, { label: "Moderate", value: "moderate" }, { label: "High", value: "high" }
                            ]} />
                        </div>
                    </motion.div>
                )
            case 4:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Clinical Inputs <span className="text-sm font-normal text-muted-foreground">(Optional)</span></h2>
                        <p className="text-sm text-muted-foreground mb-4">If you have recent blood test results, enter them here for higher accuracy.</p>
                        <div className="grid gap-6 mb-8">
                            <NumberInput formData={formData} updateForm={updateForm} label="FSH Level" field="fsh" placeholder="e.g. 5.2" suffix="mIU/mL" />
                            <NumberInput formData={formData} updateForm={updateForm} label="LH Level" field="lh" placeholder="e.g. 8.1" suffix="mIU/mL" />
                            <NumberInput formData={formData} updateForm={updateForm} label="Fasting Insulin" field="insulin" placeholder="e.g. 15" suffix="mIU/L" />
                            <NumberInput formData={formData} updateForm={updateForm} label="Blood Pressure (Systolic)" field="bp" placeholder="e.g. 120" suffix="mmHg" />
                        </div>
                    </motion.div>
                )
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden relative">
            <AnimatePresence>
                {isAnalyzing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="mb-8 p-4 bg-primary/10 rounded-full"
                        >
                            <Activity className="h-12 w-12 text-primary" />
                        </motion.div>
                        <h2 className="text-3xl font-black mb-2 text-foreground">Analyzing Your Profile</h2>
                        <p className="text-muted-foreground mb-8 max-w-sm">Our AI is processing your clinical markers and lifestyle data against 10,000+ medical records...</p>

                        <div className="w-full max-w-md h-3 bg-muted rounded-full overflow-hidden mb-8 border border-border/50">
                            <motion.div
                                className="h-full bg-primary"
                                initial={{ width: 0 }}
                                animate={{ width: `${analysisProgress}%` }}
                            />
                        </div>

                        <button
                            onClick={() => router.push("/dashboard")}
                            className="inline-flex items-center justify-center rounded-xl text-sm font-bold border-2 border-primary/20 bg-white hover:bg-primary hover:text-white h-12 px-8 transition-all shadow-xl shadow-primary/5"
                        >
                            Skip to Results <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Progress Bar Header */}
            <div className="bg-muted px-6 py-4 border-b border-border/50">
                <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-muted-foreground">Step {currentStep + 1} of {steps.length}</span>
                    <span className="text-primary">{steps[currentStep].title}</span>
                </div>
                <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: `${((currentStep) / steps.length) * 100}%` }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Form Content */}
            <div className="p-6 md:p-8 min-h-[400px]">
                <form onSubmit={submitForm}>
                    <AnimatePresence mode="wait">
                        {renderStep()}
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="flex justify-between mt-10 pt-6 border-t border-border/50">
                        <button
                            type="button"
                            onClick={prevStep}
                            disabled={currentStep === 0 || isSubmitting}
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 disabled:opacity-50 disabled:pointer-events-none"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </button>

                        {currentStep < steps.length - 1 ? (
                            <button
                                type="button"
                                onClick={nextStep}
                                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 shadow h-10 px-4 py-2"
                            >
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                            </button>
                        ) : (
                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    onClick={(e) => {
                                        // Reset clinical fields if skipping
                                        // But we can just submit current state (defaults are empty)
                                    }}
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-6 py-2"
                                >
                                    Skip & Finish
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:opacity-90 shadow h-10 px-6 py-2"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center">
                                            <Activity className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                                        </span>
                                    ) : (
                                        <span className="flex items-center">
                                            <CheckCircle2 className="mr-2 h-4 w-4" /> Generate Risk Report
                                        </span>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}
