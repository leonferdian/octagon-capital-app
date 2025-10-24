import Link from "next/link";
import { headers } from "next/headers";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { Icons, Icon as IconType } from "@/components/icons";

import "@/styles/globals.css";

export const metadata = {
  title: "Octagon Capital - AI-Powered Crypto Investment Platform",
  description: "Make data-driven decisions in cryptocurrency markets with Octagon Capital's AI-powered platform.",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/signin");
  }

  const headersList = headers();
  const pathname = headersList.get('x-pathname') || headersList.get('x-url')?.split('?')[0] || '/dashboard';

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader user={user} />
            <div className="flex-1">
              <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
                <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
                  <div className="relative overflow-hidden h-full py-6 pr-6 lg:py-8">
                    <div className="h-full overflow-y-auto">
                      <nav className="space-y-1">
                        <NavItem href="/dashboard" icon="LayoutDashboard" pathname={pathname}>
                          Dashboard
                        </NavItem>
                        <NavItem href="/portfolio" icon="PieChart" pathname={pathname}>
                          Portfolio
                        </NavItem>
                        <NavItem href="/portfolio/rebalance" icon="Target" pathname={pathname}>
                          Rebalance
                        </NavItem>
                        <NavItem href="/portfolio/analytics" icon="Activity" pathname={pathname}>
                          Analytics
                        </NavItem>
                        <NavItem href="/market" icon="BarChart3" pathname={pathname}>
                          Market
                        </NavItem>
                        <NavItem href="/calculators" icon="Calculator" pathname={pathname}>
                          Calculators
                        </NavItem>
                        <NavItem href="/clan" icon="Users" pathname={pathname}>
                          Clan
                        </NavItem>
                        <NavItem href="/settings" icon="Settings" pathname={pathname}>
                          Settings
                        </NavItem>
                      </nav>
                    </div>
                  </div>
                </aside>
                <main className="py-6 lg:py-8">
                  {children}
                </main>
              </div>
            </div>
            <SiteFooter className="border-t" />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

function NavItem({
  href,
  icon,
  children,
  pathname,
}: {
  href: string;
  icon: IconType;
  children: React.ReactNode;
  pathname: string;
}) {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
        isActive ? "bg-accent" : "transparent"
      )}
    >
      <span className="mr-2 flex h-4 w-4 items-center justify-center">
        {(() => {
          const IconComponent = Icons[icon];
          return IconComponent ? <IconComponent className="h-4 w-4" /> : null;
        })()}
      </span>
      {children}
    </Link>
  );
}
