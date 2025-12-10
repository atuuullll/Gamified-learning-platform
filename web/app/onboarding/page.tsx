"use client";

import { useEffect, useState } from "react";
import { onboardingApi, getSession } from "@/app/components/api";
import { BookOpen, Award, Target } from "lucide-react";
import { toast } from "sonner";

type Subject = { id: string; name: string };

export default function OnboardingPage() {
  const [grade, setGrade] = useState<string>("8");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prefillDone, setPrefillDone] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const session = await getSession();
        const user = session?.message?.user;
        if (user?.grade) {
          // Already onboarded
          window.location.href = "/dashboard";
          return;
        }
      } catch (e) {
        console.error("Session check failed:", e);
      }
      setPrefillDone(true);
    })();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onboardingApi(Number(grade));
      toast.success("Onboarding completed!");
      window.location.href = "/dashboard";
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Failed to save onboarding";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!prefillDone) return null;

  return (
    <main className="min-h-[calc(100dvh-64px)] grid place-items-center p-6 bg-gradient-to-br from-gradient-start to-gradient-end">
      <div className="w-full max-w-md">
        <div className="rounded-3xl bg-card p-8 shadow-2xl border border-border">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center text-card-foreground mb-2">
            Welcome to EduManthan!
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Let's personalize your learning journey
          </p>

          <form onSubmit={submit} className="space-y-6">
            <div>
              <label htmlFor="grade" className="block text-sm font-semibold text-card-foreground mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4" />
                  What grade are you in?
                </div>
              </label>
              <select
                id="grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive text-destructive text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              {loading ? "Setting up..." : "Get Started"}
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            You can change this anytime in your settings.
          </p>
        </div>
      </div>
    </main>
  );
}
      <form onSubmit={submit} className="w-full max-w-md bg-card rounded-xl p-6 shadow border border-border">
        <h1 className="text-2xl font-bold text-foreground">Tell us about you</h1>
        <p className="text-sm text-muted-foreground mt-1">We will personalize your subjects.</p>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Grade/Class</label>
            <select className="w-full border border-border bg-background rounded p-3 text-foreground" value={grade} onChange={(e) => setGrade(e.target.value)}>
              {Array.from({ length: 12 }, (_, i) => String(i + 1)).map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
        {error && <p className="text-destructive text-sm mt-2">{error}</p>}
        <button disabled={loading} className="mt-4 w-full bg-primary text-primary-foreground rounded p-3 font-semibold disabled:opacity-60 hover:bg-primary/90 transition-colors">
          {loading ? "Saving..." : "Continue"}
        </button>
      </form>
    </main>
  );
}
