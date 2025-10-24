"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Icons, Icon as IconType } from "@/components/icons"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

interface NavItem {
  href: string
  icon: IconType
  label: string
}

const navItems: NavItem[] = [
  { href: "/dashboard", icon: "LayoutDashboard", label: "Dashboard" },
  { href: "/portfolio", icon: "PieChart", label: "Portfolio" },
  { href: "/portfolio/rebalance", icon: "Target", label: "Rebalance" },
  { href: "/portfolio/analytics", icon: "Activity", label: "Analytics" },
  { href: "/market", icon: "BarChart3", label: "Market" },
  { href: "/calculators", icon: "Calculator", label: "Calculators" },
  { href: "/clan", icon: "Users", label: "Clan" },
  { href: "/settings", icon: "Settings", label: "Settings" },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Icons.menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span>Octagon Capital</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="mt-6 flex flex-col space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                )}
              >
                <span className="mr-3 flex h-5 w-5 items-center justify-center">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </Link>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

// Icon component for dynamic icon rendering
function Icon({ name, className }: { name: IconType; className?: string }) {
  const IconComponent = Icons[name]
  return IconComponent ? <IconComponent className={className} /> : null
}
