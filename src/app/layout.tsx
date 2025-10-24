import type { Metadata } from "next"
import "@/styles/globals.css"
import { WebSocketProvider } from "@/contexts/websocket-context"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "Octagon Capital - AI-Powered Crypto Investment",
  description: "Premium AI-powered crypto investment platform",
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#ffffff',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://octagon.capital',
    title: 'Octagon Capital',
    description: 'AI-Powered Crypto Investment Platform',
    siteName: 'Octagon Capital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Octagon Capital',
    description: 'AI-Powered Crypto Investment Platform',
    creator: '@octagoncapital',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <WebSocketProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </WebSocketProvider>
        <Toaster />
      </body>
    </html>
  )
}
