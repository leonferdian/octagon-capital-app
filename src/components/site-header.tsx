"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { User } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/icons"
import { UserNav } from "@/components/user-nav"
import { MobileNav } from "@/components/mobile-nav"

export function SiteHeader({ user }: { user?: User | null }) {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        isScrolled && "shadow-sm"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span className="inline-block font-bold">Octagon Capital</span>
          </Link>
          <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            <Link
              href="/dashboard"
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === "/dashboard"
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              Dashboard
            </Link>
            <Link
              href="/market"
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname.startsWith("/market")
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              Market
            </Link>
            <Link
              href="/portfolio"
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname.startsWith("/portfolio")
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              Portfolio
            </Link>
            <Link
              href="/clan"
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname.startsWith("/clan") ? "text-foreground" : "text-foreground/60"
              )}
            >
              Clan
            </Link>
          </nav>
          <MobileNav />
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Icons.search className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Icons.bell className="h-4 w-4" />
            <span className="sr-only">Notifications</span>
          </Button>
          {user ? (
            <UserNav user={user} />
          ) : (
            <Button asChild>
              <Link href="/auth/signin">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
