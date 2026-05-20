"use client"

import { use, useState, useEffect } from "react"
import { ChevronRight, BookOpen, ArrowLeft, Zap, Trophy } from "lucide-react"
import { api } from "@/lib/api"

// Define types for our data
interface Chapter {
    id: string
    title: string
    order: number
}

interface PageParams {
    params: Promise<{
        subjectId: string
    }>
}

export default function SubjectPage({ params }: PageParams) {
    const { subjectId } = use(params)
    const [chapters, setChapters] = useState<Chapter[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!subjectId) return

        const fetchChapters = async () => {
            try {
                const { data } = await api.get(`/api/v1/content/subjects/${subjectId}/chapters`)
                // Sort chapters by order if available
                data.sort((a: Chapter, b: Chapter) => (a.order || 0) - (b.order || 0))
                setChapters(data)
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message)
                } else {
                    setError("An unknown error occurred")
                }
            } finally {
                setLoading(false)
            }
        }

        fetchChapters()
    }, [subjectId])

    if (loading) {
        return (
            <div className="min-h-screen bg-background p-4 sm:p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="animate-pulse space-y-6">
                        <div className="h-6 bg-muted rounded-xl w-32"></div>
                        <div className="h-10 bg-muted rounded-xl w-1/2"></div>
                        <div className="h-4 bg-muted rounded-xl w-2/3"></div>
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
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
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
                                    Chapters
                                </h1>
                                <p className="text-muted-foreground mt-1">Choose a chapter to explore missions and start learning</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Trophy className="w-4 h-4 text-yellow-500" />
                                <span>{chapters.length} chapters available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-purple-500" />
                                <span>Earn XP by completing missions</span>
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
                        {chapters.length === 0 ? (
                            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-border">
                                <BookOpen className="w-16 h-16 text-muted mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-foreground mb-2">No chapters available</h3>
                                <p className="text-muted-foreground">Chapters for this subject will appear here once they&apos;re generated.</p>
                            </div>
                        ) : (
                            chapters.map((chapter, index) => (
                                <a href={`/chapters/${chapter.id}`} key={chapter.id} className="block group">
                                    <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border group-hover:border-primary/50">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-gradient-start to-gradient-end rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                                        {chapter.title}
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground">Chapter {index + 1} • Click to explore missions</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Zap className="w-4 h-4" />
                                                    <span>Missions inside</span>
                                                </div>
                                                <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
