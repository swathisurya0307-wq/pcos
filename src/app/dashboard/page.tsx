"use client"

import { useState, useEffect, useRef } from "react"
import { RiskMeter, ExplainableAIChart, HormoneRadarChart } from "@/components/dashboard/charts"
import { Calendar, Activity, Download, ArrowRight, Salad, Dumbbell, MapPin } from "lucide-react"
import Link from "next/link"
import { motion, Variants } from "framer-motion"
import { useReactToPrint } from "react-to-print"
import { ClinicalReport } from "@/components/dashboard/clinical-report"

export default function DashboardPage() {
    const [riskScore, setRiskScore] = useState<number>(0);
    const [bmi, setBmi] = useState<number>(0);
    const [shapData, setShapData] = useState<any[]>([]);
    const [hormoneData, setHormoneData] = useState<any[]>([]);
    const [userData, setUserData] = useState<any>(null);
    const [riskLevel, setRiskLevel] = useState<string>("Low");

    const [accuracy, setAccuracy] = useState<number>(0);
    const [confidence, setConfidence] = useState<number>(0);

    const reportRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: reportRef,
        documentTitle: `Aura_Medical_Report_${new Date().getTime()}`,
    });

    useEffect(() => {
        const saved = localStorage.getItem('pcos_prediction');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setRiskScore(data.risk_score || 0);
                setBmi(data.bmi || 0);
                setUserData(data.user_data || null);
                setRiskLevel(data.risk_level || "Low");
                setAccuracy(data.model_accuracy || 98.5);
                setConfidence(data.confidence_score || 85.0);

                // Construct SHAP data from backend analysis
                if (data.analysis?.top_factors) {
                    const mappedFactors = data.analysis.top_factors.map((f: any) => {
                        let actualVal = "N/A";
                        if (f.name === "Insulin") actualVal = data.user_data?.clinical?.insulin || "N/A";
                        else if (f.name === "Cycle Length") actualVal = data.user_data?.cycleLength + " days";
                        else if (f.name === "BMI") actualVal = data.bmi.toFixed(1);
                        else if (f.name === "Lifestyle") actualVal = data.user_data?.lifestyle?.dietPreference || "N/A";
                        else if (f.name === "Age") actualVal = data.user_data?.age;

                        return {
                            name: f.name,
                            value: f.weight,
                            actual: actualVal
                        };
                    });
                    setShapData(mappedFactors);
                }

                // Construct Hormone data for Radar
                const hormones = [
                    { subject: 'FSH', A: data.user_data?.clinical?.fsh || 0, fullMark: 20 },
                    { subject: 'LH', A: data.user_data?.clinical?.lh || 0, fullMark: 20 },
                    { subject: 'Insulin', A: data.user_data?.clinical?.insulin || 0, fullMark: 50 },
                    { subject: 'BP', A: (data.user_data?.clinical?.bp / 150) * 10 || 0, fullMark: 10 },
                    { subject: 'Age (Scaled)', A: (data.user_data?.age / 50) * 10 || 0, fullMark: 10 },
                ];
                setHormoneData(hormones);

            } catch (e) {
                console.error("Error parsing prediction:", e);
            }
        }
    }, []);

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const item: Variants = {
        hidden: { opacity: 0, scale: 0.95, filter: "blur(4px)" },
        show: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transition: { type: "spring" as const, stiffness: 350, damping: 25 }
        }
    }

    return (
        <div className="min-h-screen pb-20 relative overflow-hidden bg-[#fafafa]">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/5 via-secondary/2 to-transparent pointer-events-none" />

            <div className="container py-12 px-4 mx-auto max-w-7xl relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4"
                >
                    <div className="space-y-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-5xl font-black tracking-tight text-[#0f172a]">Health insights Dashboard</h1>
                            <div className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                                {accuracy}% Accuracy
                            </div>
                        </div>
                        <p className="text-muted-foreground text-lg font-medium">
                            Personalized risk analysis generated on {typeof window !== 'undefined' ? new Date().toLocaleDateString() : '...'}
                        </p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <button
                            onClick={() => handlePrint()}
                            className="group flex-1 md:flex-none inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-base font-bold transition-all border-2 border-primary/10 bg-white hover:bg-primary hover:text-white h-14 px-8 shadow-xl shadow-primary/5"
                        >
                            <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" /> Export Medical Report
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid gap-8"
                >
                    {/* Top Grid: Risk Meter & SHAP */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <motion.div variants={item} className="lg:col-span-1 rounded-[2.5rem] overflow-hidden bg-white border border-border/40 shadow-2xl shadow-black/5 relative group">
                            <div className="absolute top-8 right-8 z-10">
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1 text-right">Confidence</div>
                                <div className="text-sm font-black text-secondary">{confidence.toFixed(1)}%</div>
                            </div>
                            <RiskMeter score={riskScore} />
                        </motion.div>
                        <motion.div variants={item} className="lg:col-span-2 rounded-[2.5rem] overflow-hidden bg-white border border-border/40 shadow-2xl shadow-black/5">
                            <ExplainableAIChart data={shapData} />
                        </motion.div>
                    </div>

                    {/* Second Grid: Quick Stats & Radar Chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <motion.div variants={item} className="p-10 rounded-[2.5rem] border border-border/40 bg-white shadow-2xl shadow-black/5 flex flex-col justify-center hover:bg-muted/30 transition-all duration-300 group">
                                <div className="flex items-center text-muted-foreground mb-6">
                                    <div className="p-3 rounded-2xl bg-primary/10 mr-4 shadow-inner group-hover:scale-110 transition-transform">
                                        <Activity className="h-7 w-7 text-primary" />
                                    </div>
                                    <span className="font-bold text-xl tracking-tight">BMI Analysis</span>
                                </div>
                                <div className="text-6xl font-black mb-3 text-[#0f172a]">{bmi.toFixed(1)}</div>
                                <div className={`text-sm font-bold inline-block px-4 py-1.5 rounded-full w-max shadow-sm ${bmi < 18.5 ? "bg-blue-500/10 text-blue-600" :
                                    bmi < 25 ? "bg-emerald-500/10 text-emerald-600" :
                                        bmi < 30 ? "bg-amber-500/10 text-amber-600" :
                                            "bg-red-500/10 text-red-600"
                                    }`}>
                                    {bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal Range" : bmi < 30 ? "Overweight" : "Obese"}
                                </div>
                            </motion.div>

                            <motion.div variants={item} className="p-10 rounded-[2.5rem] border border-border/40 bg-white shadow-2xl shadow-black/5 flex flex-col justify-center hover:bg-muted/30 transition-all duration-300 group">
                                <div className="flex items-center text-muted-foreground mb-6">
                                    <div className="p-3 rounded-2xl bg-secondary/10 mr-4 shadow-inner group-hover:scale-110 transition-transform">
                                        <Calendar className="h-7 w-7 text-[#0a2b2b]" />
                                    </div>
                                    <span className="font-bold text-xl tracking-tight">Menstrual Cycle</span>
                                </div>
                                <div className="text-6xl font-black mb-3 text-[#0f172a]">
                                    {userData?.cycleLength || "--"}
                                    <span className="text-2xl font-bold text-muted-foreground ml-1"> days</span>
                                </div>
                                <div className={`text-sm font-bold inline-block px-4 py-1.5 rounded-full w-max shadow-sm ${userData?.cycleRegularity === 'regular' ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"}`}>
                                    {userData?.cycleRegularity === 'regular' ? "Regular Pattern" : "Irregular Pattern"}
                                </div>
                            </motion.div>
                        </div>

                        <motion.div variants={item} className="lg:col-span-1 rounded-[2.5rem] overflow-hidden bg-white border border-border/40 shadow-2xl shadow-black/5">
                            <HormoneRadarChart data={hormoneData} />
                        </motion.div>
                    </div>

                    <motion.h2 variants={item} className="text-3xl font-black tracking-tight mt-10 mb-4 text-[#0f172a]">Direct Medical Action Plans</motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div variants={item} className="p-10 rounded-[2.5rem] border border-border/40 bg-white shadow-2xl shadow-black/5 flex flex-col relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none opacity-50" />
                            <div className="z-10 flex flex-col h-full items-start">
                                <div className="p-5 bg-primary/10 rounded-2xl text-primary mb-8 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(244,90,141,0.3)] transition-all duration-500 shadow-inner">
                                    <Salad className="h-10 w-10" />
                                </div>
                                <h3 className="text-3xl font-black mb-4 text-[#0f172a]">Nutritional Strategy</h3>
                                <p className="text-muted-foreground mb-10 text-lg leading-relaxed font-medium">
                                    {hormoneData.some(h => h.subject === 'Insulin' && h.A > 20)
                                        ? "Insulin-Regulated protocol focusing on low glycemic index foods to manage serum levels."
                                        : `A structured ${userData?.lifestyle?.dietPreference || "PCOS-friendly"} protocol focusing on metabolic balance and hormonal health.`}
                                </p>
                                <Link href="/plans/diet" className="mt-auto inline-flex items-center justify-center rounded-2xl bg-[#0f172a] text-white font-bold h-14 px-10 shadow-xl hover:bg-primary transition-all duration-300 w-full sm:w-auto">
                                    Explore Diet Plan <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="p-10 rounded-[2.5rem] border border-border/40 bg-white shadow-2xl shadow-black/5 flex flex-col relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-transparent pointer-events-none opacity-50" />
                            <div className="z-10 flex flex-col h-full items-start">
                                <div className="p-5 bg-secondary/10 rounded-2xl text-secondary mb-8 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(10,43,43,0.2)] transition-all duration-500 shadow-inner">
                                    <Dumbbell className="h-10 w-10" />
                                </div>
                                <h3 className="text-3xl font-black mb-4 text-[#0f172a]">Physical Wellness</h3>
                                <p className="text-muted-foreground mb-10 text-lg leading-relaxed font-medium">
                                    {bmi > 25
                                        ? "Joint-safe metabolic conditioning designed for BMI-targeted fat oxidation and endocrine modulation."
                                        : "Corrective exercise routines designed to improve metabolic health and hormonal balance."}
                                </p>
                                <Link href="/plans/exercise" className="mt-auto inline-flex items-center justify-center rounded-2xl border-2 border-border bg-white text-[#0f172a] font-bold h-14 px-10 shadow-xl hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-300 w-full sm:w-auto">
                                    Explore Exercise Plan <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="md:col-span-2 p-10 rounded-[2.5rem] border border-emerald-100 bg-emerald-50 shadow-2xl shadow-emerald-900/5 flex flex-col md:flex-row items-center gap-8 group hover:bg-emerald-100/50 transition-all duration-500">
                            <div className="p-6 bg-white rounded-3xl shadow-xl shadow-emerald-900/5 group-hover:scale-110 transition-transform flex-shrink-0">
                                <MapPin className="h-12 w-12 text-emerald-600" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-3xl font-black mb-3 text-emerald-900">Professional Counseling</h3>
                                <p className="text-emerald-800/70 text-lg font-medium mb-6 max-w-2xl">
                                    Your AI report is just the start. Connect with specialized healthcare providers nearby for a formal clinical consultation and personalized care.
                                </p>
                                <Link href="/hospitals" className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 text-white font-bold h-14 px-10 shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all">
                                    Find Nearby Clinics <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Hidden Clinical Report for Printing */}
                <div className="hidden">
                    <ClinicalReport
                        ref={reportRef}
                        riskScore={riskScore}
                        riskLevel={riskLevel}
                        bmi={bmi}
                        userData={userData}
                        shapData={shapData}
                        hormoneData={hormoneData}
                        accuracy={accuracy}
                        confidence={confidence}
                    />
                </div>
            </div>
        </div>
    )
}
