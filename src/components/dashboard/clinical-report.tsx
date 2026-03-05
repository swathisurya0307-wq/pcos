"use client"

import React from "react"
import { SHAPItem, HormoneItem } from "./charts"

interface ClinicalReportProps {
    riskScore: number;
    riskLevel: string;
    bmi: number;
    userData: any;
    shapData: SHAPItem[];
    hormoneData: HormoneItem[];
    accuracy: number;
    confidence: number;
}

export const ClinicalReport = React.forwardRef<HTMLDivElement, ClinicalReportProps>((props, ref) => {
    const { riskScore, riskLevel, bmi, userData, shapData, hormoneData, accuracy, confidence } = props;
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div ref={ref} className="p-16 bg-white text-slate-900 font-serif max-w-[800px] mx-auto print:p-8">
            {/* Logo & Header */}
            <div className="flex justify-between items-start border-b-4 border-slate-900 pb-8 mb-8">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900">AURA MEDICAL</h1>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Advanced Diagnostic Laboratory</p>
                </div>
                <div className="text-right text-xs space-y-1 font-sans font-semibold text-slate-600 uppercase">
                    <p>Report ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    <p>Date: {today}</p>
                    <p>Status: FINAL REPORT</p>
                </div>
            </div>

            {/* Patient Information */}
            <div className="grid grid-cols-2 gap-8 mb-10 py-6 px-8 bg-slate-50 border border-slate-200 rounded-sm">
                <div className="space-y-2">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Patient Information</h2>
                    <p className="text-sm"><span className="font-bold uppercase w-24 inline-block">Patient:</span> Jane Doe</p>
                    <p className="text-sm"><span className="font-bold uppercase w-24 inline-block">Age:</span> {userData?.age || "N/A"}</p>
                    <p className="text-sm"><span className="font-bold uppercase w-24 inline-block">Sex:</span> Female</p>
                    <p className="text-sm"><span className="font-bold uppercase w-24 inline-block">BMI:</span> {bmi.toFixed(1)}</p>
                </div>
                <div className="space-y-2">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Clinical Context</h2>
                    <p className="text-sm"><span className="font-bold uppercase w-32 inline-block">Regimen:</span> {userData?.lifestyle?.dietPreference || "Standard"}</p>
                    <p className="text-sm"><span className="font-bold uppercase w-32 inline-block">Cycle Length:</span> {userData?.cycleLength || "N/A"} Days</p>
                    <p className="text-sm"><span className="font-bold uppercase w-32 inline-block">Cycle Regularity:</span> {userData?.cycleRegularity || "N/A"}</p>
                </div>
            </div>

            {/* Risk Assessment Summary */}
            <div className="mb-12">
                <h2 className="text-xl font-black border-b-2 border-slate-200 pb-3 mb-6 uppercase tracking-tight">Executive Risk Summary</h2>
                <div className="flex items-center gap-10">
                    <div className="flex-1">
                        <p className="text-sm leading-relaxed text-slate-700 italic">
                            This assessment utilizes a high-precision Random Forest ensemble model to evaluate the likelihood of Polycystic Ovary Syndrome (PCOS) symptoms based on provided biometric and clinical biomarkers.
                        </p>
                        <div className="mt-6 flex gap-6">
                            <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm flex-1">
                                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Model Accuracy</div>
                                <div className="text-lg font-black text-slate-900">{accuracy}%</div>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm flex-1">
                                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Report Confidence</div>
                                <div className="text-lg font-black text-slate-900">{confidence.toFixed(1)}%</div>
                            </div>
                        </div>
                    </div>
                    <div className="text-center p-6 border-4 border-slate-900 rounded-sm min-w-[150px]">
                        <div className="text-xs font-black uppercase text-slate-500 mb-1">Risk Score</div>
                        <div className="text-5xl font-black">{riskScore}%</div>
                        <div className={`mt-2 text-xs font-bold uppercase tracking-widest px-3 py-1 bg-slate-900 text-white`}>
                            {riskLevel} Risk Case
                        </div>
                    </div>
                </div>
            </div>

            {/* Clinical Marker Results Table */}
            <div className="mb-12">
                <h2 className="text-xl font-black border-b-2 border-slate-200 pb-3 mb-6 uppercase tracking-tight">Clinical Pathology & Markers</h2>
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-slate-100 italic text-left">
                            <th className="p-3 text-xs font-black uppercase tracking-wider border border-slate-200">Biomarker / Factor</th>
                            <th className="p-3 text-xs font-black uppercase tracking-wider border border-slate-200 text-center">Observed Value</th>
                            <th className="p-3 text-xs font-black uppercase tracking-wider border border-slate-200 text-center">Impact Weight</th>
                            <th className="p-3 text-xs font-black uppercase tracking-wider border border-slate-200">Diagnostic Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm font-sans">
                        {shapData.map((factor, idx) => (
                            <tr key={idx} className="border-b border-slate-100">
                                <td className="p-3 font-bold border-l border-r border-slate-200">{factor.name}</td>
                                <td className="p-3 text-center border-r border-slate-200">{factor.actual}</td>
                                <td className="p-3 text-center border-r border-slate-200">{(factor.value * 100).toFixed(0)}%</td>
                                <td className="p-3 border-r border-slate-200 italic font-medium">
                                    {factor.value > 0.3 ? "Critical Concern" : factor.value > 0.15 ? "Elevated Correlation" : "Low Significance"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Hormonal Indicators Radar Logic (Mental Note: Render as table for PDF) */}
            <div className="mb-12">
                <h2 className="text-xl font-black border-b-2 border-slate-200 pb-3 mb-6 uppercase tracking-tight">Hormonal Profile</h2>
                <div className="grid grid-cols-2 gap-4">
                    {hormoneData.map((h, i) => (
                        <div key={i} className="flex justify-between p-3 border border-slate-100 italic">
                            <span className="font-bold uppercase text-xs">{h.subject}</span>
                            <span className="font-black text-slate-900">{h.A}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Physician Notes */}
            <div className="border-2 border-slate-200 p-8 rounded-sm mb-12">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Physician Notes / Recommendations</h3>
                <div className="space-y-4">
                    <div className="w-full border-b border-slate-300 pb-2 h-6" />
                    <div className="w-full border-b border-slate-300 pb-2 h-6" />
                    <div className="w-full border-b border-slate-300 pb-2 h-6" />
                    <div className="w-full border-b border-slate-300 pb-2 h-6" />
                </div>
            </div>

            {/* Footer */}
            <div className="pt-8 border-t border-slate-200 flex justify-between items-end italic text-[10px] text-slate-400">
                <p>This report is generated by Aura Medical AI. For clinical diagnosis, please consult a registered medical officer.</p>
                <div className="text-right">
                    <p className="font-black text-slate-900 text-xs mt-1">Digitally Signed: Chief Pathologist [AI System]</p>
                </div>
            </div>
        </div>
    );
});

ClinicalReport.displayName = "ClinicalReport";
