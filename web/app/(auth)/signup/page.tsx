"use client"
import { useState } from "react"
import type React from "react"

import { User, Mail, Lock, Sparkles, ArrowRight } from "lucide-react"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth, signInWithGoogleAndGetIdToken } from "@/lib/firebase"
import { api } from "@/lib/api"
import { executeRecaptcha } from "@/lib/recaptcha"

export default function SignupPage() {
    const [form, setForm] = useState({ email: "", password: "", displayName: "" })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handlePostSignup = async (uid: string, email: string, displayName: string, recaptchaToken?: string | null) => {
        try {
            await api.post("/api/v1/auth/user/signup", { uid, email, displayName, recaptchaToken });
            window.location.href = "/";
        } catch (err) {
            console.error("Backend sync failed", err);
            window.location.href = "/";
        }
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        try {
            const recaptchaToken = await executeRecaptcha("signup")
            const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
            await updateProfile(userCredential.user, { displayName: form.displayName });
            await handlePostSignup(userCredential.user.uid, userCredential.user.email!, form.displayName, recaptchaToken);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Something went wrong"
            setError(message)
            setLoading(false)
        }
    }

    const handleGoogleLogin = async (e: React.MouseEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const recaptchaToken = await executeRecaptcha("signup")
            await signInWithGoogleAndGetIdToken();
            const user = auth.currentUser;
            if (user) {
                // For Google Sign In, we use 'signin' endpoint which does lazy creation
                await api.post("/api/v1/auth/user/signin", { uid: user.uid, email: user.email!, recaptchaToken });
                window.location.href = "/";
            }
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Google Sign In failed"
            setError(message)
            setLoading(false)
        }
    };

    return (
        <main className="min-h-[calc(100dvh-64px)] bg-background p-4 sm:p-6 transition-colors duration-500">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-20 h-20 bg-indigo-200 dark:bg-indigo-900/20 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute top-40 right-20 w-32 h-32 bg-purple-200 dark:bg-purple-900/20 rounded-full opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-pink-200 dark:bg-pink-900/20 rounded-full opacity-20 animate-pulse delay-500"></div>
            </div>

            <div className="relative max-w-md mx-auto">
                <div className="text-center mb-8 animate-fade-in">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gradient-start to-gradient-end rounded-2xl mb-4 shadow-lg">
                        <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
                        Join EduManthan
                    </h1>
                    <p className="text-muted-foreground mt-2 text-balance">
                        Start your gamified learning journey and unlock your potential
                    </p>
                </div>

                <form
                    onSubmit={onSubmit}
                    className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-border"
                >
                    <div className="space-y-5">
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <input
                                className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-background/50 text-foreground placeholder:text-muted-foreground/50"
                                placeholder="Display name"
                                value={form.displayName}
                                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <input
                                className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-background/50 text-foreground placeholder:text-muted-foreground/50"
                                type="email"
                                placeholder="Email address"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <input
                                className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-background/50 text-foreground placeholder:text-muted-foreground/50"
                                type="password"
                                placeholder="Create password"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        type="button"
                        className="mt-6 w-full flex items-center justify-center gap-3 py-3 px-4 border border-border rounded-xl hover:bg-muted transition-all duration-200 font-medium text-foreground hover:shadow-md active:scale-95"
                    >
                        <img src="/google.svg" alt="Google" className="w-5 h-5" />
                        Continue with Google
                    </button>

                    {error && (
                        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-900/50 rounded-xl">
                            <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    <button
                        disabled={loading}
                        className="mt-6 w-full bg-gradient-to-r from-gradient-start to-gradient-end text-white rounded-xl py-3 px-4 font-semibold disabled:opacity-60 hover:shadow-lg transition-all duration-200 active:scale-95 disabled:active:scale-100 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Creating account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
                <p className="text-center mt-6 text-muted-foreground">
                    Already have an account?{" "}
                    <a href="/signin" className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline">
                        Sign in
                    </a>
                </p>
            </div>
        </main>
    )
}
