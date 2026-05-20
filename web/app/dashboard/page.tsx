"use client"
import { useEffect, useState } from "react"
import { getUserSubjects, getSession, getAllMissions } from "@/lib/api"
import Link from "next/link"
import { Trophy, Zap, BookOpen, Target, Star, TrendingUp, Award, Sparkles } from "lucide-react"
import { toast } from "sonner"

type Subject = { id: string; name: string }
type Mission = { id: string; title: string; description?: string }

export default function Dashboard() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [missions, setMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [userStatus, setUserStatus] = useState<{ level: number; xp: number; displayName?: string } | null>(null)

  const loadUserData = async () => {
    try {
      const [subjectsRes, missionsRes, sessionRes] = await Promise.all([
        getUserSubjects(),
        getAllMissions(),
        getSession(),
      ])
      
      setSubjects(subjectsRes)
      setMissions(missionsRes)
      
      const user = sessionRes?.message?.user
      if (!user?.grade) {
        window.location.href = "/onboarding"
        return
      }
      
      setUserStatus({
        level: user.level ?? 1,
        xp: user.xp ?? 0,
        displayName: user.displayName || user.name || "Student",
      })
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Failed to load dashboard"
      setError(message)
      toast.error(message)
    }
  }

  useEffect(() => {
    ;(async () => {
      await loadUserData()
      setLoading(false)
    })()
  }, [])

  // Refresh user data when page regains focus (e.g., returning from game)
  useEffect(() => {
    const handleFocus = () => {
      loadUserData()
    }

    window.addEventListener("focus", handleFocus)
    return () => window.removeEventListener("focus", handleFocus)
  }, [])

  const getProgressToNextLevel = (xp: number) => {
    const xpPerLevel = 1000
    const currentLevelXp = xp % xpPerLevel
    const progress = (currentLevelXp / xpPerLevel) * 100
    return { progress, currentLevelXp, xpPerLevel }
  }

  if (loading) {
    return (
      <main className="min-h-[calc(100dvh-64px)] bg-background p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded-xl w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-muted rounded-2xl"></div>
              ))}
            </div>
            <div className="h-64 bg-muted rounded-2xl"></div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[calc(100dvh-64px)] bg-background p-4 sm:p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/80 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <h1 className="break-words text-3xl font-bold leading-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent sm:text-4xl">
              Welcome back, {userStatus?.displayName}!
            </h1>
            <p className="text-muted-foreground mt-1">Ready to continue your learning adventure?</p>
          </div>
          {userStatus && (
            <div className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              Level {userStatus.level}
            </div>
          )}
        </div>

        {userStatus && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-90 font-medium">Current Level</div>
                  <div className="text-3xl font-bold">{userStatus.level}</div>
                </div>
                <Trophy className="w-10 h-10 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-90 font-medium">Total XP</div>
                  <div className="text-3xl font-bold">{userStatus.xp.toLocaleString()}</div>
                </div>
                <Zap className="w-10 h-10 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-90 font-medium">Subjects</div>
                  <div className="text-3xl font-bold">{subjects.length}</div>
                </div>
                <BookOpen className="w-10 h-10 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm opacity-90 font-medium">Missions</div>
                  <div className="text-3xl font-bold">{missions.length}</div>
                </div>
                <Target className="w-10 h-10 opacity-80" />
              </div>
            </div>
          </div>
        )}

        {userStatus && (
          <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Progress to Level {userStatus.level + 1}</h3>
                <p className="text-sm text-muted-foreground mt-1">Complete games and courses to earn XP</p>
              </div>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium text-muted-foreground">
                  {getProgressToNextLevel(userStatus.xp).currentLevelXp} / {getProgressToNextLevel(userStatus.xp).xpPerLevel} XP
                </span>
              </div>
            </div>

            {/* Main Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1">
                  <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500 shadow-lg"
                      style={{ width: `${getProgressToNextLevel(userStatus.xp).progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-right">
                {Math.round(getProgressToNextLevel(userStatus.xp).progress)}% to Level {userStatus.level + 1}
              </p>
            </div>

            {/* XP Breakdown */}
            <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-muted/30 rounded-xl">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{userStatus.level}</p>
                <p className="text-xs text-muted-foreground mt-1">Current Level</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">{userStatus.xp}</p>
                <p className="text-xs text-muted-foreground mt-1">Total XP</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-chart-2">{getProgressToNextLevel(userStatus.xp).xpPerLevel - getProgressToNextLevel(userStatus.xp).currentLevelXp}</p>
                <p className="text-xs text-muted-foreground mt-1">XP Until Next</p>
              </div>
            </div>

            {/* Tips */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <span className="font-semibold">💡 Tip:</span> Play games and complete courses to earn XP and level up! Higher accuracy and streaks earn more XP.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
            <p className="text-destructive font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-primary" />
                  Your Subjects
                </h2>
                <div className="text-sm text-muted-foreground">{subjects.length} subjects available</div>
              </div>

              {subjects.length === 0 ? (
                <div className="bg-card rounded-2xl p-8 text-center shadow-lg border border-border">
                  <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No subjects yet</h3>
                  <p className="text-muted-foreground">Your personalized subjects will appear here once generated.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {subjects.map((subject) => (
                    <Link
                      key={subject.id}
                      href={`/subjects/${subject.id}`}
                      className="group bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border hover:border-primary/50"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                          <TrendingUp className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{subject.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Click to explore chapters</span>
                        <Sparkles className="w-3 h-3 text-yellow-500" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Target className="w-6 h-6 text-primary" />
                  Recent Missions
                </h2>
                <div className="text-sm text-muted-foreground">{missions.length} missions completed</div>
              </div>

              {missions.length === 0 ? (
                <div className="bg-card rounded-2xl p-8 text-center shadow-lg border border-border">
                  <Target className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No missions started</h3>
                  <p className="text-muted-foreground">Start learning a subject to generate missions!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {missions.map((mission) => (
                    <Link
                      key={mission.id}
                      href={`/missions/${mission.id}`}
                      className="group bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border hover:border-primary/50"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                          <Award className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1">{mission.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {mission.description || "Complete this mission to earn XP and unlock new challenges!"}
                      </p>
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-full">Active</span>
                        <span className="text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Continue <TrendingUp className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  )
}
