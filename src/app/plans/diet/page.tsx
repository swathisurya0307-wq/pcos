"use client"

import { useState, useEffect } from "react"
import { Salad, Download, Calendar as CalendarIcon, CheckCircle2, AlertCircle, ChevronRight, Apple, Clock, Flame, Droplet, RefreshCw } from "lucide-react"
import { generateCalendarSync } from "@/utils/calendar"
import { motion } from "framer-motion"

export default function DietPlanPage() {
    const [riskData, setRiskData] = useState<any>(null)
    const [dietType, setDietType] = useState<string>("Standard")

    useEffect(() => {
        const saved = localStorage.getItem('pcos_prediction')
        if (saved) {
            try {
                const data = JSON.parse(saved)
                setRiskData(data)
                setDietType(data.user_data?.lifestyle?.dietPreference || "Standard")
            } catch (e) {
                console.error("Error loading diet data:", e)
            }
        }
    }, [])

    const topFactors = riskData?.analysis?.top_factors || []
    const isHighInsulinRisk = topFactors.some(
        (f: any) => (f.name === "Insulin" || f.name === "Insulin Resistance") && f.weight > 0.2
    )
    const isHighWeightRisk = topFactors.some((f: any) => f.name === "BMI" || f.name === "Weight")

    const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    // Dynamic Plan Generator
    const getPlan = () => {
        const isVeg = dietType.toLowerCase().includes("veg")

        if (isHighInsulinRisk) {
            return [
                { breakfast: "Avocado & Egg White Scramble", lunch: "Kale & Chickpea Power Bowl", dinner: isVeg ? "Roasted Tempeh with Asparagus" : "Baked Salmon with Asparagus", snack: "Raw Walnuts", cals: 1550 },
                { breakfast: "Chia Pudding with Almond Milk", lunch: "Lentil & Spinach Stew", dinner: isVeg ? "Grilled Paneer with Broccoli" : "Roasted Turkey with Broccoli", snack: "Cucumber with Hummus", cals: 1500 },
                { breakfast: "Low-GI Berry Smoothie", lunch: "Quinoa & Black Bean Salad", dinner: "Zucchini Noodles with Pesto", snack: "Pumpkin Seeds", cals: 1450 },
                { breakfast: "Greek Yogurt with Flaxseeds", lunch: "Tofu Stir-fry with Peppers", dinner: isVeg ? "Spiced Chickpea Bowl" : "Grilled Sea Bass with Greens", snack: "1/2 Small Green Apple", cals: 1520 },
                { breakfast: "Mushroom & Spinach Omelet", lunch: isVeg ? "Tempeh Salad Wrap" : "Chickpea Salad Wrap", dinner: isVeg ? "Paneer Tikka with Greens" : "Lean Chicken Curry", snack: "Almonds", cals: 1600 },
                { breakfast: "Overnight Oats with Seeds", lunch: "Mediterranean Salad with Feta", dinner: isVeg ? "Steamed Tofu with Bok Choy" : "Steamed Cod with Bok Choy", snack: "Celery Sticks", cals: 1480 },
                { breakfast: "Poached Eggs with Sautéed Kale", lunch: "Mixed Greens & Edamame Bowl", dinner: isVeg ? "Herb-Crusted Tofu" : "Herb-Crusted Chicken", snack: "Greek Yogurt", cals: 1550 },
            ]
        }

        // Standard PCOS Balanced Plan
        return [
            { breakfast: "Spinach Omelet", lunch: "Quinoa Salad", dinner: isVeg ? "Roasted Cauliflower" : "Baked Salmon", snack: "Nuts", cals: 1650 },
            { breakfast: "Avocado Toast", lunch: "Lentil Soup", dinner: isVeg ? "Tofu Steak" : "Grilled Chicken", snack: "Apple & PB", cals: 1700 },
            { breakfast: "Chia Pudding", lunch: isVeg ? "Chickpea Wrap" : "Turkey Wrap", dinner: "Tofu Stir-fry", snack: "Walnuts", cals: 1600 },
            { breakfast: "Protein Bowl", lunch: "Bean Salad", dinner: "Zoodle Pesto", snack: "Eggs", cals: 1550 },
            { breakfast: "Oatmeal", lunch: isVeg ? "Halloumi Salad" : "Shrimp Salad", dinner: isVeg ? "Lentil Shepherd's Pie" : "Lean Beef Chili", snack: "Hummus", cals: 1800 },
            { breakfast: "Scrambled Eggs", lunch: isVeg ? "Paneer Quinoa" : "Chicken Quinoa", dinner: isVeg ? "Roasted Eggplant" : "Baked Cod", snack: "Edamame", cals: 1750 },
            { breakfast: "Grain Pancakes", lunch: "Chili & Salad", dinner: isVeg ? "Beyond Meatballs" : "Turkey Meatballs", snack: "Dark Choc", cals: 1680 },
        ]
    }

    const currentPlan = getPlan()

    return (
        <div className="container py-12 mx-auto px-4 max-w-6xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
            >
                <div>
                    <div className="flex items-center space-x-3 text-primary mb-3">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <Salad className="h-8 w-8" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tight">Personalized Nutrition Protocol</h1>
                    </div>
                    <p className="text-muted-foreground text-lg font-medium">
                        Optimized for <span className="text-primary font-bold">{dietType}</span> preferences
                        {isHighInsulinRisk && " with strictly low-glycemic focus."}
                        {isHighWeightRisk && !isHighInsulinRisk && " with metabolic efficiency focus."}
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold border-2 border-primary/10 bg-white shadow-xl hover:bg-muted h-12 px-6 transition-all">
                        <Download className="mr-2 h-5 w-5 text-primary" /> Export PDF
                    </button>
                    <button
                        onClick={() => generateCalendarSync("7-Day PCOS Diet", currentPlan, "Diet")}
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold bg-[#0f172a] text-white shadow-xl hover:bg-primary h-12 px-8 transition-all"
                    >
                        <CalendarIcon className="mr-2 h-5 w-5" /> Sync to Calendar
                    </button>
                </div>
            </motion.div>

            {/* Medical Rationale Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-10 p-8 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/20 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <CheckCircle2 className="h-32 w-32 text-emerald-600" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-emerald-700 font-black uppercase tracking-widest text-xs mb-4">
                        <AlertCircle className="h-4 w-4" /> Clinical Rationale
                    </div>
                    <h2 className="text-2xl font-black mb-3 text-slate-900">Why this plan works for you</h2>
                    <p className="text-slate-600 leading-relaxed font-medium max-w-3xl">
                        {isHighInsulinRisk
                            ? "Your analysis identified Insulin Resistance as a primary risk driver. This protocol prioritizes complex fibers and healthy fats to stabilize blood glucose levels and improve insulin sensitivity, which is critical for hormonal balance."
                            : isHighWeightRisk
                                ? "With BMI identified as a key factor, we've optimized your caloric intake and macro ratios to support sustainable fat oxidation while maintaining lean muscle mass."
                                : riskData?.risk_level === "High"
                                    ? "Given your high risk profile, this plan focuses on systemic inflammation reduction and hormonal stabilization through a high-nutrient, low-processed food approach."
                                    : "Based on your clinical markers, we've structured a balanced macro profile to support metabolic health while maintaining steady energy levels throughout the day."
                        }
                    </p>
                </div>
            </motion.div>

            {/* Daily Water Goal */}
            <div className="mb-12 p-6 rounded-3xl bg-blue-500/5 border border-blue-500/10 flex items-center shadow-sm">
                <div className="p-4 bg-blue-500/10 rounded-2xl mr-6 text-blue-600">
                    <Droplet className="h-8 w-8" />
                </div>
                <div>
                    <h3 className="font-black text-blue-900 text-lg">Metabolic Hydration Goal</h3>
                    <p className="text-blue-800/70 font-medium">Drink 2.8 Liters daily. Consistent hydration facilitates the clearance of excess androgens and supports hepatic detoxification.</p>
                </div>
            </div>

            <div className="grid gap-8">
                {weekDays.map((day, index) => (
                    <motion.div
                        key={day}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col lg:flex-row items-stretch rounded-[2.5rem] border border-border/40 bg-white shadow-2xl shadow-black/5 overflow-hidden hover:shadow-primary/5 transition-all group"
                    >
                        {/* Day Column */}
                        <div className="bg-slate-50 p-8 lg:w-56 flex-shrink-0 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border/40 relative">
                            <span className="text-3xl font-black text-[#0f172a] mb-2">{day}</span>
                            <div className="flex items-center text-primary font-bold text-sm">
                                <RefreshCw className="h-4 w-4 mr-2 group-hover:rotate-180 transition-transform duration-700" />
                                {currentPlan[index].cals} kcal
                            </div>
                        </div>

                        {/* Meals Grid */}
                        <div className="p-8 flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="flex flex-col">
                                <span className="text-xs font-black uppercase text-rose-500 mb-3 tracking-widest">Breakfast</span>
                                <span className="text-base font-bold text-slate-800 leading-tight">{currentPlan[index].breakfast}</span>
                            </div>

                            <div className="flex flex-col border-t sm:border-t-0 sm:border-l border-slate-100 sm:pl-8 pt-6 sm:pt-0">
                                <span className="text-xs font-black uppercase text-emerald-600 mb-3 tracking-widest">Lunch</span>
                                <span className="text-base font-bold text-slate-800 leading-tight">{currentPlan[index].lunch}</span>
                            </div>

                            <div className="flex flex-col border-t sm:border-t-0 lg:border-l border-slate-100 pt-6 sm:pt-0 lg:pl-8">
                                <span className="text-xs font-black uppercase text-amber-600 mb-3 tracking-widest">Dinner</span>
                                <span className="text-base font-bold text-slate-800 leading-tight">{currentPlan[index].dinner}</span>
                            </div>

                            <div className="flex flex-col border-t sm:border-t-0 sm:border-l lg:border-t-0 lg:border-l border-slate-100 sm:pl-8 pt-6 sm:pt-0 lg:pl-8">
                                <span className="text-xs font-black uppercase text-blue-500 mb-3 tracking-widest">Afternoon Snack</span>
                                <span className="text-base font-bold text-slate-800 leading-tight">{currentPlan[index].snack}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
