"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { getSession, signout } from "@/app/components/api"
import { BookOpen, Users, LayoutDashboard, LogIn, UserPlus, Menu, X, LogOut } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const [isAuthed, setIsAuthed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    ;(async () => {
      try {
        const data = await getSession()
        setIsAuthed(Boolean(data?.message?.isAuthenticated))
      } catch {}
    })()

    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSignOut = async () => {
    try {
      await signout()
      setIsAuthed(false)
      toast.success("Signed out successfully")
      router.push("/")
      router.refresh()
    } catch {
      toast.error("Failed to sign out")
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 h-16 border-b border-border/60 bg-background/90 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled
          ? "shadow-sm"
          : "shadow-none"
      }`}
    >
      <nav className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 font-extrabold text-xl sm:text-2xl bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent hover:scale-[1.02] transition-transform duration-300"
        >
          <div className="w-10 h-10 shrink-0 bg-gradient-to-br from-gradient-start to-gradient-end rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-300">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          EduManthan
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {isAuthed && (
            <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-full border border-border/50">
              <Link
                href="/community"
                className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background transition-all duration-300"
              >
                <Users className="w-4 h-4" />
                Community
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background transition-all duration-300"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3 pl-4 lg:pl-6 border-l border-border/50">
            <ModeToggle />
            
            {!isAuthed ? (
              <>
                <Link href="/signin">
                  <Button variant="ghost" className="rounded-full hover:bg-muted font-semibold transition-all duration-300 hover:scale-105">
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign in
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign up
                  </Button>
                </Link>
              </>
            ) : (
              <Button 
                variant="ghost" 
                onClick={handleSignOut}
                className="rounded-full hover:bg-destructive/10 hover:text-destructive transition-all duration-300"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ModeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b shadow-xl transition-all duration-300 origin-top ${
          isMobileMenuOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none"
        }`}
      >
        <div className="p-4 space-y-4">
          {isAuthed && (
            <div className="space-y-2">
              <Link
                href="/community"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground font-medium transition-colors"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Users className="w-5 h-5" />
                </div>
                Community
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted text-foreground font-medium transition-colors"
              >
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                Dashboard
              </Link>
            </div>
          )}

          <div className="pt-4 border-t border-border">
            {!isAuthed ? (
              <div className="grid grid-cols-2 gap-4">
                <Link href="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-center rounded-xl h-12 text-base">
                    Sign in
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full justify-center rounded-xl h-12 text-base font-bold shadow-lg">
                    Sign up
                  </Button>
                </Link>
              </div>
            ) : (
              <Button 
                variant="destructive" 
                onClick={() => {
                  handleSignOut()
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-center rounded-xl h-12"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
