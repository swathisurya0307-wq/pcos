"use client"
import Link from "next/link"
import { ArrowRight, Activity, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function LoginPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const verified = searchParams.get("verified")

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            const res = await fetch("http://localhost:8000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.detail || "Login failed")

            // Save JWT Token
            localStorage.setItem("aura_token", data.access_token)
            localStorage.setItem("aura_user", JSON.stringify(data.user))

            // Dispatch event for navbar update
            window.dispatchEvent(new Event("auth-change"))

            // Redirect to dashboard
            router.push("/dashboard")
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
                <div className="absolute inset-0 bg-primary/90" />
                <div className="relative z-20 flex items-center text-lg font-medium space-x-2">
                    <Activity className="h-6 w-6" />
                    <span>Aura</span>
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;Aura has completely changed how I manage my health. The insights are incredibly valuable and the personalized plans fit perfectly into my lifestyle.&rdquo;
                        </p>
                        <footer className="text-sm">Sarah Jenkins</footer>
                    </blockquote>
                </div>
            </div>

            {/* Right side: Login Form */}
            <div className="p-8 lg:p-8 flex items-center justify-center h-full">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Welcome back
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Enter your email and password to sign in
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {verified && (
                            <div className="p-3 text-sm text-emerald-600 bg-emerald-50 rounded-md border border-emerald-200 text-center font-medium">
                                Account verified! Please log in.
                            </div>
                        )}
                        {error && <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md border border-red-200">{error}</div>}

                        <form onSubmit={handleLogin}>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <label className="text-sm font-medium leading-none" htmlFor="email">Email</label>
                                    <input
                                        id="email" placeholder="name@example.com" type="email"
                                        value={email} onChange={e => setEmail(e.target.value)} required
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
                                    </div>
                                    <input
                                        id="password" type="password"
                                        value={password} onChange={e => setPassword(e.target.value)} required
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                </div>
                                <button
                                    type="submit" disabled={loading}
                                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 mt-2 w-full disabled:opacity-50"
                                >
                                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                    Sign In
                                </button>
                            </div>
                        </form>
                    </div>

                    <p className="px-8 text-center text-sm text-muted-foreground">
                        Don&apos;t have an account?{" "}
                        <Link href="/auth/register" className="underline underline-offset-4 hover:text-primary">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
