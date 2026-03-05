"use client"
import Link from "next/link"
import { Activity, ArrowRight, Loader2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
    const router = useRouter()
    const [step, setStep] = useState<1 | 2>(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // Form State
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [otp, setOtp] = useState("")

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            const res = await fetch("http://localhost:8000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password })
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.detail || "Registration failed")

            setStep(2) // Move to OTP step
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            const res = await fetch("http://localhost:8000/auth/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp })
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.detail || "Verification failed")

            // Redirect to login after successful verification
            router.push("/auth/login?verified=true")
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container relative flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0 min-h-[calc(100vh-4rem)]">
            {/* Left side: Graphic/Pattern */}
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-secondary/90 text-secondary-foreground" />
                <div className="relative z-20 flex items-center text-lg font-medium space-x-2 text-secondary-foreground">
                    <Activity className="h-6 w-6" />
                    <span>Aura</span>
                </div>
                <div className="relative z-20 mt-auto text-secondary-foreground">
                    <blockquote className="space-y-2">
                        <p className="text-lg font-medium">
                            Join thousands of women taking control of their health with predictive AI and personalized guidance.
                        </p>
                    </blockquote>
                </div>
            </div>

            {/* Right side: Register Form */}
            <div className="p-8 lg:p-8 flex items-center justify-center h-full">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {step === 1 ? "Create an account" : "Verify Email"}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {step === 1 ? "Enter your details below to create your account" : `We sent a 6-digit code to ${email}`}
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {error && <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md border border-red-200">{error}</div>}

                        {step === 1 ? (
                            <form onSubmit={handleRegister}>
                                <div className="grid gap-4">
                                    <div className="grid gap-2">
                                        <label className="text-sm font-medium leading-none" htmlFor="name">Full Name</label>
                                        <input
                                            id="name" placeholder="Jane Doe" type="text"
                                            value={name} onChange={e => setName(e.target.value)} required
                                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <label className="text-sm font-medium leading-none" htmlFor="email">Email</label>
                                        <input
                                            id="email" placeholder="name@example.com" type="email"
                                            value={email} onChange={e => setEmail(e.target.value)} required
                                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
                                        <input
                                            id="password" type="password"
                                            value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        />
                                    </div>
                                    <div className="grid gap-2 mt-2">
                                        <p className="text-xs text-muted-foreground text-center mb-2">
                                            By clicking continue, you agree to our <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link>
                                        </p>
                                    </div>
                                    <button
                                        type="submit" disabled={loading}
                                        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 w-full disabled:opacity-50"
                                    >
                                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                        Create Account
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <form onSubmit={handleVerifyOTP}>
                                <div className="grid gap-4">
                                    <div className="grid gap-2">
                                        <label className="text-sm font-medium leading-none text-center" htmlFor="otp">Enter 6-Digit OTP</label>
                                        <input
                                            id="otp" placeholder="123456" type="text" maxLength={6}
                                            value={otp} onChange={e => setOtp(e.target.value)} required
                                            className="flex h-12 w-full rounded-md border border-input bg-transparent px-3 py-1 text-center text-xl tracking-[0.5em] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                        />
                                    </div>
                                    <button
                                        type="submit" disabled={loading || otp.length < 6}
                                        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-secondary text-secondary-foreground shadow hover:bg-secondary/90 h-9 px-4 py-2 mt-4 w-full disabled:opacity-50"
                                    >
                                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify & Activate"}
                                    </button>
                                    <button
                                        type="button" onClick={() => setStep(1)}
                                        className="text-sm text-muted-foreground hover:text-primary mt-2"
                                    >
                                        Change Email
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    <p className="px-8 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="underline underline-offset-4 hover:text-primary">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
