import Link from "next/link"
import { Activity } from "lucide-react"

export function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background">
            <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <Activity className="h-6 w-6 text-primary" />
                            <span className="font-bold text-lg">Aura</span>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                            Advanced PCOS Risk Prediction & Wellness Platform. Your real-time healthcare partner.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Platform</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/assessment" className="hover:text-primary transition-colors">Risk Assessment</Link></li>
                            <li><Link href="/dashboard" className="hover:text-primary transition-colors">Insights Dashboard</Link></li>
                            <li><Link href="/plans" className="hover:text-primary transition-colors">Personalized Plans</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About PCOS</Link></li>
                            <li><Link href="/community" className="hover:text-primary transition-colors">Community Forum</Link></li>
                            <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><span className="text-xs text-muted-foreground italic mt-2 block">
                                Disclaimer: Aura is not a substitute for professional medical advice, diagnosis, or treatment.
                            </span></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Aura Wellness. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
