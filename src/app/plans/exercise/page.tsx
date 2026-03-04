"use client"

import { useState, useEffect } from "react"
import { Dumbbell, Calendar as CalendarIcon, Download, RefreshCw, ChevronRight, Activity, Zap, Heart, ShieldCheck, Info } from "lucide-react"
import { motion } from "framer-motion"

export default function ExercisePlanPage() {
    const [riskData, setRiskData] = useState<any>(null)
    const [bmi, setBmi] = useState<number>(24.2)

    useEffect(() => {
        const saved = localStorage.getItem('pcos_prediction')
        if (saved) {
            try {
                const data = JSON.parse(saved)
                setRiskData(data)
                setBmi(data.bmi || 24.2)
            } catch (e) {
                console.error("Error loading exercise data:", e)
            }
        }
    }, [])

    const isHighBmi = bmi >= 25
    const isHighInsulin = riskData?.analysis?.top_factors?.some((f: any) => f.name === "Insulin" && f.weight > 0.3)

    const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    // Dynamic Exercise Engine
    const getExercisePlan = () => {
        if (isHighBmi) {
            return [
                { type: "Metabolic", title: "Low-Impact Circuit", duration: "40 min", intensity: "Moderate", cals: 350, description: "Focus on multi-joint movements with minimal joint stress." },
                { type: "Cardio", title: "Steady State Incline Walk", duration: "45 min", intensity: "Moderate", cals: 420, description: "Maintains optimal heart rate for fat oxidation." },
                { type: "Strength", title: "Full Body Resistance", duration: "35 min", intensity: "Moderate", cals: 300, description: "Increases basal metabolic rate and insulin sensitivity." },
                { type: "Rest", title: "Active Recovery / Yoga", duration: "30 min", intensity: "Low", cals: 120, description: "Gentle stretching to manage cortisol levels." },
                { type: "Metabolic", title: "PCOS-Friendly HIIT", duration: "25 min", intensity: "High", cals: 380, description: "Short bursts of activity to target visceral fat." },
                { type: "Cardio", title: "Swimming / Low-Impact", duration: "50 min", intensity: "Moderate", cals: 400, description: "Total body conditioning without orthopedic load." },
                { type: "Strength", title: "Core & Stability Focus", duration: "30 min", intensity: "Moderate", cals: 250, description: "Functional strength to support posture and metabolic health." },
            ]
        }

        if (isHighInsulin) {
            return [
                { type: "Strength", title: "Hypertrophy Circuit", duration: "50 min", intensity: "High", cals: 450, description: "Maximum GLUT4 signaling for glucose clearance." },
                { type: "Strength", title: "Lower Body Heavy Compounds", duration: "45 min", intensity: "High", cals: 400, description: "Massive glycogen depletion to manage IR." },
                { type: "Yoga", title: "Metabolic Flow", duration: "40 min", intensity: "Low", cals: 200, description: "Reduces sympathetic drive which exacerbates insulin res." },
                { type: "Rest", title: "Full Rest / Recovery", duration: "0 min", intensity: "N/A", cals: 0, description: "Essential for hormonal recalibration." },
                { type: "Strength", title: "Upper Body Hypertrophy", duration: "45 min", intensity: "Moderate", cals: 320, description: "Builds metabolically active lean tissue." },
                { type: "Cardio", title: "Zone 2 Low-Intensity", duration: "60 min", intensity: "Moderate", cals: 350, description: "Increases mitochondrial density for better metabolic flexibility." },
                { type: "Strength", title: "Full Body Metabolic Blast", duration: "40 min", intensity: "High", cals: 420, description: "Combined movement types for peak insulin sensitivity." },
            ]
        }

        // Default Balanced PCOS Plan
        return [
            { type: "Strength", title: "Lower Body Focus", duration: "45 min", intensity: "Moderate", cals: 320, description: "Balanced strength work." },
            { type: "Cardio", title: "HIIT Session", duration: "25 min", intensity: "High", cals: 400, description: "Effective fat burning." },
            { type: "Yoga", title: "Stress Relief Flow", duration: "30 min", intensity: "Low", cals: 150, description: "Cortisol management." },
            { type: "Rest", title: "Active Recovery", duration: "20 min", intensity: "Very Low", cals: 80, description: "Light movement." },
            { type: "Strength", title: "Upper Body & Core", duration: "40 min", intensity: "Moderate", cals: 280, description: "Lean muscle support." },
            { type: "Cardio", title: "Endurance Walk/Jog", duration: "60 min", intensity: "Moderate", cals: 450, description: "Heart health focus." },
            { type: "Yoga", title: "Flexibility Focus", duration: "35 min", intensity: "Low", cals: 180, description: "Range of motion work." },
        ]
    }

    const currentPlan = getExercisePlan()

    return (
        <div className="container py-12 mx-auto px-4 max-w-6xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8"
            >
                <div>
                    <div className="flex items-center space-x-3 text-secondary-foreground mb-4">
                        <div className="p-3 bg-secondary/10 rounded-2xl">
                            <Dumbbell className="h-8 w-8 text-secondary-foreground" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tight text-[#0f172a]">Kinetic Health Protocol</h1>
                    </div>
                    <p className="text-muted-foreground text-lg font-medium max-w-2xl">
                        Diagnostic-driven movement strategy for <span className="text-secondary-foreground font-bold">BMI: {bmi}</span>
                        {isHighInsulin && " and targeted for Insulin Sensitivity optimization."}
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold bg-[#0f172a] text-white shadow-xl hover:bg-secondary hover:text-secondary-foreground h-14 px-8 transition-all">
                        <Activity className="mr-2 h-5 w-5" /> Start Workout
                    </button>
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold border-2 border-slate-200 bg-white shadow-xl hover:bg-slate-50 h-14 px-8 transition-all">
                        <Download className="mr-2 h-5 w-5" /> Export PDF
                    </button>
                </div>
            </motion.div>

            {/* Medical Justification Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="mb-12 p-10 rounded-[2.5rem] bg-secondary/5 border-2 border-secondary/10 relative overflow-hidden group hover:border-secondary/20 transition-all"
            >
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
                    <Zap className="h-48 w-48 text-[#0f172a]" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-secondary-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">
                        <ShieldCheck className="h-4 w-4" /> Medical Justification
                    </div>
                    <h2 className="text-3xl font-black mb-6 text-[#0f172a]">Impact on PCOS Morphology</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-6 bg-white/50 rounded-2xl border border-white">
                            <div className="flex items-center gap-3 mb-3 font-bold text-[#0f172a]">
                                <Zap className="h-5 w-5 text-amber-500" /> Metabolic Shift
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                {isHighBmi
                                    ? "High-volume, low-impact resistance training is selected to maximize muscle cross-sectional area without joint inflammation, creating a larger 'sink' for glucose storage."
                                    : "Strength-focused hypertrophy improves baseline metabolic rate, crucial for long-term weight maintenance and hormonal stability."
                                }
                            </p>
                        </div>
                        <div className="p-6 bg-white/50 rounded-2xl border border-white">
                            <div className="flex items-center gap-3 mb-3 font-bold text-[#0f172a]">
                                <Heart className="h-5 w-5 text-rose-500" /> Endocrine Modulation
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                {isHighInsulin
                                    ? "This protocol avoids prolonged, extreme endurance cardio which can spike cortisol; instead focusing on anaerobic power to clear insulin via the AKT/mTOR pathway."
                                    : "Strategic yoga and interval training work together to balance the parasympathetic nervous system, lowering serum androgen levels over time."
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="grid gap-8">
                {weekDays.map((day, index) => (
                    <motion.div
                        key={day}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col lg:flex-row items-stretch rounded-[3rem] border border-slate-100 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden hover:shadow-secondary/10 transition-all group lg:min-h-[140px]"
                    >
                        {/* Day Column */}
                        <div className="bg-[#0f172a] p-10 lg:w-64 flex-shrink-0 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-800 text-white relative items-center">
                            <span className="text-3xl font-black mb-2 opacity-50 group-hover:opacity-100 transition-opacity">{day}</span>
                            <div className="flex items-center text-secondary font-black text-sm tracking-widest">
                                <Zap className="h-4 w-4 mr-2" />
                                {currentPlan[index].intensity}
                            </div>
                        </div>

                        {/* Workout Details */}
                        <div className="p-10 flex-grow flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                            <div className="flex-grow">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest shadow-sm border ${currentPlan[index].type === 'Strength' ? 'bg-blue-500/10 text-blue-600 border-blue-200' :
                                            currentPlan[index].type === 'Cardio' ? 'bg-rose-500/10 text-rose-600 border-rose-200' :
                                                currentPlan[index].type === 'Yoga' ? 'bg-amber-500/10 text-amber-600 border-amber-200' :
                                                    'bg-slate-500/10 text-slate-600 border-slate-200'
                                        }`}>
                                        {currentPlan[index].type}
                                    </span>
                                    <span className="text-sm text-slate-400 font-black tracking-widest uppercase flex items-center">
                                        <Activity className="h-4 w-4 mr-1.5" /> {currentPlan[index].duration}
                                    </span>
                                </div>
                                <h3 className="font- black text-2xl text-[#0f172a] mb-2">{currentPlan[index].title}</h3>
                                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-xl flex items-start gap-2">
                                    <Info className="h-4 w-4 mt-1 shrink-0 text-slate-300" />
                                    {currentPlan[index].description}
                                </p>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-slate-400 w-full md:w-auto self-end md:self-center">
                                <div className="flex flex-col border-l-2 border-slate-100 pl-6 h-full justify-center">
                                    <span className="block text-[10px] font-black uppercase tracking-widest text-slate-300 mb-1">Burn Est.</span>
                                    <span className="text-lg font-black text-[#0f172a]">~{currentPlan[index].cals} kcal</span>
                                </div>
                                <button className="hidden md:flex p-4 hover:bg-slate-50 border-2 border-slate-100 rounded-3xl transition-all hover:scale-105 active:scale-95 group/btn shadow-sm">
                                    <ChevronRight className="h-6 w-6 text-[#0f172a] group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
