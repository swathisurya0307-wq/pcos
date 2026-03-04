"use client"

import Link from "next/link"
import { motion, Variants } from "framer-motion"
import { ArrowRight, ShieldCheck, Activity, BrainCircuit } from "lucide-react"

export default function Home() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  }

  return (
    <div className="flex flex-col items-center overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 min-h-[90vh] flex items-center justify-center bg-background">
        {/* Floating background elements (simulated 3D) */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-primary/20 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute bottom-20 right-[10%] w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        />

        <div className="container px-4 md:px-6 mx-auto text-center relative z-10">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center space-y-6"
          >
            <motion.div variants={item} className="inline-flex items-center rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground dark:text-primary mb-4 border border-primary/30 shadow-[0_0_15px_rgba(186,255,57,0.2)]">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Advanced PCOS Prediction Platform
            </motion.div>

            <motion.h1 variants={item} className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl max-w-4xl text-foreground drop-shadow-xl">
              Healthcare, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 drop-shadow-[0_0_25px_rgba(244,90,141,0.6)]">Simplified.</span>
            </motion.h1>

            <motion.p variants={item} className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-2xl mt-6 font-medium">
              Understand your health and take control of your future with real-time AI risk assessment.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row justify-center gap-4 mt-8 w-full max-w-sm sm:max-w-none hover:shadow-primary/20">
              <Link
                href="/assessment"
                className="inline-flex items-center justify-center rounded-full text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 hover:shadow-[0_0_20px_rgba(186,255,57,0.4)] h-14 px-8 py-2 w-full sm:w-auto"
              >
                Start Free Assessment <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center rounded-full text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border-2 border-primary/50 bg-background/50 backdrop-blur hover:bg-primary/10 hover:border-primary text-foreground h-14 px-8 py-2 w-full sm:w-auto"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section (Bento style) */}
      <section id="features" className="w-full py-20 relative z-20">
        <div className="container px-4 md:px-6 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          >

            <div className="group flex flex-col items-start p-8 rounded-[2rem] border border-border/40 bg-card shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="p-4 rounded-2xl bg-primary/20 text-primary mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(244,90,141,0.5)] transition-all duration-300">
                <BrainCircuit className="h-8 w-8 drop-shadow-md" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground drop-shadow-sm">Predictive AI</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our machine learning models analyze your symptoms, clinical inputs, and lifestyle factors to predict PCOS risk with high accuracy.
              </p>
            </div>

            <div className="group flex flex-col items-start p-8 rounded-[2rem] border border-border/40 bg-card shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 md:mt-8">
              <div className="p-4 rounded-2xl bg-secondary/10 text-secondary mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(10,43,43,0.3)] transition-all duration-300">
                <Activity className="h-8 w-8 drop-shadow-md" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground drop-shadow-sm">Personalized Plans</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive customized 1-week diet and exercise plans based on your unique BMI, risk score, and personal preferences.
              </p>
            </div>

            <div className="group flex flex-col items-start p-8 rounded-[2rem] border border-border/40 bg-card shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 md:-mt-8">
              <div className="p-4 rounded-2xl bg-muted text-muted-foreground mb-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-primary group-hover:shadow-[0_0_30px_rgba(244,90,141,0.5)] transition-all duration-300">
                <ShieldCheck className="h-8 w-8 drop-shadow-md" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground drop-shadow-sm">Secure & Private</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your health data is encrypted and strictly confidential. We prioritize your privacy above all else with zero-compromise security.
              </p>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  )
}
