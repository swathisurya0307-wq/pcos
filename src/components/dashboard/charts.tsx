"use client"

import * as React from "react"
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts"
import { Activity, AlertTriangle, Info, CheckCircle, TrendingUp, HeartPulse } from "lucide-react"

// --- Types ---
export interface SHAPItem {
    name: string;
    value: number;
    actual: string;
}

export interface HormoneItem {
    subject: string;
    A: number;
    fullMark: number;
}

export function RiskMeter({ score }: { score: number }) {
    const data = [
        { name: "Risk", value: score },
        { name: "Safe", value: 100 - score },
    ]

    // Color based on risk level
    const COLORS = score < 33 ? ["#10b981", "#e5e7eb"] : score < 66 ? ["#f59e0b", "#e5e7eb"] : ["#ef4444", "#e5e7eb"];
    const riskCategory = score < 33 ? "Low Risk" : score < 66 ? "Moderate Risk" : "High Risk";
    const RiskIcon = score < 33 ? CheckCircle : score < 66 ? AlertTriangle : Activity;

    return (
        <div className="flex flex-col items-center justify-center p-8 h-full">
            <h3 className="text-xl font-bold mb-2">Overall Risk Score</h3>
            <p className="text-sm text-muted-foreground mb-8 text-center px-4">Based on our advanced predictive AI model</p>

            <div className="relative h-56 w-full max-w-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="100%"
                            startAngle={180}
                            endAngle={0}
                            innerRadius={80}
                            outerRadius={105}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={4}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="text-6xl font-black drop-shadow-sm">{score}%</span>
                </div>
            </div>

            <div className={`mt-6 flex items-center px-6 py-2.5 rounded-full font-bold shadow-sm ${score < 33 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                score < 66 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                    "bg-red-500/10 text-red-600 dark:text-red-400"
                }`}>
                <RiskIcon className="w-5 h-5 mr-2" />
                {riskCategory}
            </div>

            <p className="text-sm font-medium text-muted-foreground mt-6 text-center max-w-[260px] leading-relaxed">
                {score < 33 ? "Your profile shows manageable indicators. Maintain a healthy lifestyle." :
                    score < 66 ? "Moderate indicators detected. We recommend dietary and lifestyle monitoring." :
                        "High indicators detected. We strongly recommend consulting a healthcare professional."}
            </p>
        </div>
    )
}

export function ExplainableAIChart({ data }: { data: SHAPItem[] }) {
    return (
        <div className="p-8 h-full">
            <div className="flex items-center mb-2">
                <TrendingUp className="w-6 h-6 mr-3 text-primary drop-shadow-sm" />
                <h3 className="text-2xl font-bold">Top Contributing Factors</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-8">Medical variables with the highest impact on your risk prediction.</p>

            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        layout="vertical"
                        data={data}
                        margin={{ top: 0, right: 30, left: 60, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" opacity={0.5} />
                        <XAxis type="number" hide />
                        <YAxis
                            dataKey="name"
                            type="category"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'hsl(var(--foreground))', fontSize: 13, fontWeight: 600 }}
                            width={100}
                        />
                        <RechartsTooltip
                            cursor={{ fill: 'hsl(var(--muted))', opacity: 0.1 }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const item = payload[0].payload;
                                    return (
                                        <div className="bg-background/95 backdrop-blur-sm border border-border/50 rounded-xl shadow-2xl p-4 min-w-[200px]">
                                            <p className="font-bold text-base border-b border-border/50 pb-2 mb-2">{item.name}</p>
                                            <div className="space-y-1.5">
                                                <p className="text-sm flex justify-between">
                                                    <span className="text-muted-foreground font-medium">Correlation Weight:</span>
                                                    <span className="font-bold">{(payload[0].value as number * 100).toFixed(0)}%</span>
                                                </p>
                                                <p className="text-sm flex justify-between">
                                                    <span className="text-muted-foreground font-medium">Your Input:</span>
                                                    <span className="text-primary font-bold">{item.actual}</span>
                                                </p>
                                            </div>
                                            <div className="mt-3 text-[11px] text-muted-foreground bg-muted/30 p-2 rounded-lg italic">
                                                * This factor accounts for {((payload[0].value as number) * 100).toFixed(1)}% of the model&apos;s current focus.
                                            </div>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Bar
                            dataKey="value"
                            fill="hsl(var(--primary))"
                            radius={[0, 6, 6, 0]}
                            barSize={24}
                            className="drop-shadow-sm"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export function HormoneRadarChart({ data }: { data: HormoneItem[] }) {
    return (
        <div className="p-8 h-full">
            <div className="flex items-center mb-2">
                <HeartPulse className="w-6 h-6 mr-3 text-secondary drop-shadow-sm" />
                <h3 className="text-2xl font-bold">Clinical Profile</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-8">Relative concentration of hormonal biomarkers vs standard ranges.</p>

            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="hsl(var(--border))" strokeOpacity={0.6} />
                        <PolarAngleAxis
                            dataKey="subject"
                            tick={{ fill: 'hsl(var(--foreground))', fontSize: 13, fontWeight: 600 }}
                        />
                        <Radar
                            name="Your Levels"
                            dataKey="A"
                            stroke="hsl(var(--secondary))"
                            fill="hsl(var(--secondary))"
                            fillOpacity={0.2}
                            strokeWidth={3}
                        />
                        <RechartsTooltip
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const item = payload[0].payload;
                                    return (
                                        <div className="bg-background/95 backdrop-blur-sm border border-border/50 rounded-xl shadow-2xl p-4">
                                            <p className="font-bold text-base mb-1">{item.subject}</p>
                                            <p className="text-2xl font-black text-secondary">{item.A}</p>
                                            <p className="text-[11px] text-muted-foreground mt-2 italic">Standardized clinical scale</p>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
