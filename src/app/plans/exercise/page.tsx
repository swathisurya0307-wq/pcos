"use client"

import { useState, useEffect } from "react"
import { Dumbbell, Activity, Download, ShieldCheck, Zap, Heart, Clock, Flame, ChevronRight, CheckCircle2, Info, RefreshCw, Calendar as CalendarIcon } from "lucide-react"
import { generateCalendarSync } from "@/utils/calendar"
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

    const topFactors = riskData?.analysis?.top_factors || []
    const isHighBmi = bmi >= 25 || topFactors.some((f: any) => f.name === "BMI" && f.weight > 0.2)
    const isHighInsulin = topFactors.some((f: any) => (f.name === "Insulin" || f.name === "Insulin Resistance") && f.weight > 0.2)

    const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    const [selectedDay, setSelectedDay] = useState<number | null>(null)

    // Dynamic Exercise Engine
    const getExercisePlan = () => {
        if (isHighBmi) {
            return [
                {
                    type: "Metabolic",
                    title: "Low-Impact Circuit",
                    duration: "40 min",
                    intensity: "Moderate",
                    cals: 350,
                    description: "Focus on multi-joint movements with minimal joint stress.",
                    movements: [
                        { name: "Incline Pushups", reps: "15 Reps", note: "Keep core engaged" },
                        { name: "Bodyweight Squats", reps: "20 Reps", note: "Chest up" },
                        { name: "Wall Sit", reps: "45 Seconds", note: "90 degree angle" },
                        { name: "Knee-to-Chest", reps: "20 Reps", note: "Slow and controlled" }
                    ]
                },
                {
                    type: "Cardio",
                    title: "Steady State Incline Walk",
                    duration: "45 min",
                    intensity: "Moderate",
                    cals: 420,
                    description: "Maintains optimal heart rate for fat oxidation.",
                    movements: [
                        { name: "Warmup Walk", reps: "5 Min", note: "Speed 3.0" },
                        { name: "Incline Climb", reps: "35 Min", note: "Incline 6-8%, Speed 3.5" },
                        { name: "Cooldown", reps: "5 Min", note: "Speed 2.5" }
                    ]
                },
                {
                    type: "Strength",
                    title: "Full Body Resistance",
                    duration: "35 min",
                    intensity: "Moderate",
                    cals: 300,
                    description: "Increases basal metabolic rate and insulin sensitivity.",
                    movements: [
                        { name: "Dumbbell Press", reps: "12 Reps x 3", note: "Controlled tempo" },
                        { name: "Glute Bridges", reps: "15 Reps x 3", note: "Squeeze at top" },
                        { name: "Bird Dog", reps: "10 Per Side x 2", note: "Maintain balance" }
                    ]
                },
                {
                    type: "Rest",
                    title: "Hormonal Recovery",
                    duration: "Active",
                    intensity: "Low",
                    cals: 120,
                    description: "Gentle stretching to manage cortisol levels and reduce inflammation.",
                    movements: [
                        { name: "Childs Pose", reps: "2 Min", note: "Breathe deep" },
                        { name: "Cat-Cow", reps: "15 Reps", note: "Pelvic tilt focus" }
                    ]
                },
                { type: "Metabolic", title: "PCOS-Friendly HIIT", duration: "25 min", intensity: "High", cals: 380, description: "Short bursts of activity to target visceral fat.", movements: [] },
                { type: "Cardio", title: "Swimming / Low-Impact", duration: "50 min", intensity: "Moderate", cals: 400, description: "Total body conditioning without orthopedic load.", movements: [] },
                { type: "Strength", title: "Core & Stability Focus", duration: "30 min", intensity: "Moderate", cals: 250, description: "Functional strength to support posture and metabolic health.", movements: [] },
            ]
        }

        if (isHighInsulin) {
            return [
                {
                    type: "Strength",
                    title: "Hypertrophy Circuit",
                    duration: "50 min",
                    intensity: "High",
                    cals: 450,
                    description: "Maximum GLUT4 signaling for glucose clearance.",
                    movements: [
                        { name: "Goble Squat", reps: "12 Reps x 4", note: "Maximum metabolic sink" },
                        { name: "Deadlift (DB)", reps: "10 Reps x 3", note: "Drive through heels" },
                        { name: "Overhead Press", reps: "12 Reps x 3", note: "No arching back" }
                    ]
                },
                {
                    type: "Strength",
                    title: "Lower Body Heavy Compounds",
                    duration: "45 min",
                    intensity: "High",
                    cals: 400,
                    description: "Massive glycogen depletion to manage IR.",
                    movements: [
                        { name: "Sumo Squats", reps: "15 Reps x 4", note: "Target inner glutes" },
                        { name: "Romanian Deadlifts", reps: "12 Reps x 3", note: "Hinge at hips" }
                    ]
                },
                {
                    type: "Yoga",
                    title: "Metabolic Flow",
                    duration: "40 min",
                    intensity: "Low",
                    cals: 200,
                    description: "Reduces sympathetic drive which exacerbates insulin res.",
                    movements: [
                        { name: "Sun Salutations", reps: "5 Rounds", note: "Link breath to move" },
                        { name: "Warrior II", reps: "30 Sec Per Side", note: "Strong core" }
                    ]
                },
                { type: "Rest", title: "Hormonal Recovery", duration: "0 min", intensity: "N/A", cals: 0, description: "Essential for hormonal recalibration and stress management.", movements: [] },
                { type: "Strength", title: "Upper Body Hypertrophy", duration: "45 min", intensity: "Moderate", cals: 320, description: "Builds metabolically active lean tissue.", movements: [] },
                { type: "Cardio", title: "Zone 2 Low-Intensity", duration: "60 min", intensity: "Moderate", cals: 350, description: "Increases mitochondrial density for better metabolic flexibility.", movements: [] },
                { type: "Strength", title: "Full Body Metabolic Blast", duration: "40 min", intensity: "High", cals: 420, description: "Combined movement types for peak insulin sensitivity.", movements: [] },
            ]
        }

        // Default Balanced PCOS Plan
        return [
            { type: "Strength", title: "Lower Body Focus", duration: "45 min", intensity: "Moderate", cals: 320, description: "Balanced strength work.", movements: [] },
            { type: "Cardio", title: "HIIT Session", duration: "25 min", intensity: "High", cals: 400, description: "Effective fat burning.", movements: [] },
            { type: "Yoga", title: "Stress Relief Flow", duration: "30 min", intensity: "Low", cals: 150, description: "Cortisol management.", movements: [] },
            { type: "Rest", title: "Hormonal Recovery", duration: "100% Rest", intensity: "Very Low", cals: 0, description: "Strategic recovery to lower systemic cortisol and allow muscles to recover.", movements: [] },
            { type: "Strength", title: "Upper Body & Core", duration: "40 min", intensity: "Moderate", cals: 280, description: "Lean muscle support.", movements: [] },
            { type: "Cardio", title: "Endurance Walk/Jog", duration: "60 min", intensity: "Moderate", cals: 450, description: "Heart health focus.", movements: [] },
            { type: "Yoga", title: "Flexibility Focus", duration: "35 min", intensity: "Low", cals: 180, description: "Range of motion work.", movements: [] },
        ]
    }

    const currentPlan = getExercisePlan()

    return (
        <div className="container py-12 mx-auto px-4 max-w-6xl relative">
            {/* Movement Breakdown Modal */}
            {selectedDay !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={() => setSelectedDay(null)}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        className="relative w-full max-w-2xl bg-white rounded-[3rem] p-10 shadow-2xl overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8">
                            <button
                                onClick={() => setSelectedDay(null)}
                                className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all font-bold"
                            >
                                ×
                            </button>
                        </div>

                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 bg-secondary/10 rounded-2xl">
                                <Activity className="h-8 w-8 text-secondary" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-black text-[#0f172a]">{currentPlan[selectedDay].title}</h3>
                                <div className="text-secondary font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                                    <Clock className="h-3 w-3" /> {currentPlan[selectedDay].duration} • {currentPlan[selectedDay].intensity} Intensity
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            {currentPlan[selectedDay].movements.length > 0 ? (
                                currentPlan[selectedDay].movements.map((move: any, i: number) => (
                                    <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-secondary/20 transition-all group">
                                        <div>
                                            <div className="font-black text-lg text-[#0f172a] group-hover:text-secondary transition-colors">{move.name}</div>
                                            <div className="text-sm text-slate-500 font-medium">{move.note}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="px-4 py-1.5 bg-white rounded-xl text-xs font-black text-secondary border border-slate-200 shadow-sm">
                                                {move.reps}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-10 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                                    <Info className="h-8 w-8 text-slate-300 mx-auto mb-4" />
                                    <p className="text-slate-500 font-medium">Standard protocol movements apply. Stay within your intensity range.</p>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => setSelectedDay(null)}
                            className="w-full h-16 bg-[#0f172a] text-white rounded-2xl font-black text-lg shadow-xl shadow-black/10 hover:bg-secondary transition-all"
                        >
                            Got it, Let's go!
                        </button>
                    </motion.div>
                </div>
            )}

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
                        Diagnostic-driven movement strategy for <span className="text-secondary-foreground font-bold">{isHighBmi ? "BMI Management" : "Hormonal Balance"} ({bmi})</span>
                        {isHighInsulin && " and targeted for Insulin Sensitivity optimization."}
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={() => generateCalendarSync("7-Day PCOS Workout", currentPlan, "Exercise")}
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold border-2 border-slate-200 bg-white shadow-xl hover:bg-slate-50 h-14 px-8 transition-all"
                    >
                        <CalendarIcon className="mr-2 h-5 w-5 text-secondary-foreground" /> Sync Calendar
                    </button>
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold bg-[#0f172a] text-white shadow-xl hover:bg-secondary hover:text-secondary-foreground h-14 px-8 transition-all">
                        <Activity className="mr-2 h-5 w-5" /> Start Workout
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
                                    : topFactors.some((f: any) => f.name === "Weight")
                                        ? "Strategic resistance training is prioritized to maximize glycogen depletion and upregulate GLUT-4 transporters for improved systemic metabolic health."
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
                                    : riskData?.risk_level === "High"
                                        ? "Intensity is modulated to prevent over-activation of the HPA-axis, ensuring that androgens are not spiked by excessive physiological stress during the workout."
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
                                <h3 className="font-black text-2xl text-[#0f172a] mb-2">{currentPlan[index].title}</h3>
                                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-xl flex items-start gap-2">
                                    <Info className="h-4 w-4 mt-1 shrink-0 text-slate-300" />
                                    {currentPlan[index].description}
                                </p>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-slate-400 w-full md:w-auto self-end md:self-center">
                                <div className="flex flex-col border-l-2 border-slate-100 pl-6 h-full justify-center">
                                    <span className="block text-[10px] font-black uppercase tracking-widest text-slate-300 mb-1">Impact</span>
                                    <span className="text-lg font-black text-[#0f172a]">
                                        {currentPlan[index].type === 'Rest' ? "Recovery" : `~${currentPlan[index].cals} kcal`}
                                    </span>
                                </div>
                                <button
                                    aria-label="View workout details"
                                    onClick={() => setSelectedDay(index)}
                                    className="hidden md:flex p-4 hover:bg-slate-50 border-2 border-slate-100 rounded-3xl transition-all hover:scale-105 active:scale-95 group/btn shadow-sm"
                                >
                                    <ChevronRight className="h-6 w-6 text-[#0f172a] group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div >
    )
}
