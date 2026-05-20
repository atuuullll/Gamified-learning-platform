"use client"

import { use, useState, useEffect } from "react"
import { ChevronRight, Zap, ArrowLeft, Target, Trophy, Star } from "lucide-react"
import { api } from "@/lib/api"

// Define types for our data
interface Mission {
    id: string
    title: string
    type: "lesson_quiz" // Or other types in the future
}

interface PageParams {
    params: Promise<{
        chapterId: string
    }>
}

export default function ChapterPage({ params }: PageParams) {
    const { chapterId } = use(params)
    const [missions, setMissions] = useState<Mission[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!chapterId) return

        const fetchMissions = async () => {
            try {
                const { data } = await api.get(`/api/v1/content/chapters/${chapterId}/missions`)
                setMissions(data)
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message)
                } else {
                    setError('An unknown error occurred')
                }
            } finally {
                setLoading(false)
            }
        }

        fetchMissions()
    }, [chapterId])

    if (loading) {
        return (
            <div className="min-h-screen bg-background p-4 sm:p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="animate-pulse space-y-6">
                        <div className="h-6 bg-muted rounded-xl w-32"></div>
                        <div className="h-32 bg-muted rounded-2xl"></div>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-20 bg-muted rounded-2xl"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background p-4 sm:p-8 transition-colors duration-500">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <a
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 font-medium transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Dashboard
                    </a>

                    <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border border-border">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-gradient-start to-gradient-end rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
                                    Missions
                                </h1>
                                <p className="text-muted-foreground mt-1">Complete missions to earn XP and unlock achievements</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600 dark:text-blue-400 font-bold text-xs">1</span>
                                </div>
                                <span>Learn concepts</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-purple-600 dark:text-purple-400 font-bold text-xs">2</span>
                                </div>
                                <span>Take quiz</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-pink-600 dark:text-pink-400 font-bold text-xs">3</span>
                                </div>
                                <span>Play challenge</span>
                            </div>
                        </div>
                    </div>
                </header>

                {error && (
                    <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-900/50 rounded-2xl p-6 mb-8">
                        <p className="text-red-600 dark:text-red-400 font-medium">Error: {error}</p>
                    </div>
                )}

                {!loading && !error && (
                    <div className="space-y-4">
                        {missions.length > 0 ? (
                            missions.map((mission, index) => (
                                <a href={`/missions/${mission.id}`} key={mission.id} className="block group">
                                    <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border group-hover:border-primary/50">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-14 h-14 bg-gradient-to-r from-gradient-start to-gradient-end rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <Zap className="w-7 h-7 text-white" />
                                                    </div>
                                                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                                                        <span className="text-xs font-bold text-yellow-800">{index + 1}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                                        {mission.title}
                                                    </h3>
                                                    <div className="flex items-center gap-4 mt-1">
                                                        <span className="text-sm text-muted-foreground">Mission {index + 1}</span>
                                                        <div className="flex items-center gap-1">
                                                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                                            <span className="text-sm text-muted-foreground">+100 XP</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                                                    <Trophy className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                                    <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Start Mission</span>
                                                </div>
                                                <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            ))
                        ) : (
                            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-border">
                                <Target className="w-16 h-16 text-muted mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-foreground mb-2">No missions yet!</h3>
                                <p className="text-muted-foreground mb-6">
                                    Missions for this chapter will be generated soon. Check back later for exciting learning adventures!
                                </p>
                                <a
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gradient-start to-gradient-end text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 active:scale-95"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    Back to Dashboard
                                </a>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
