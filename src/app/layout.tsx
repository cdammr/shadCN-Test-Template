import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import { DesignStudioShell } from "@/components/design-studio/design-studio-shell"
import { TooltipProvider } from "@/components/ui/tooltip"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Design studio | shadcn template",
  description:
    "Next.js + Tailwind + TypeScript + shadcn/ui starter for designers learning UI components.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {/* DESIGNER: TooltipProvider wraps tooltips used by the collapsible sidebar */}
        <TooltipProvider delay={0}>
          <DesignStudioShell>{children}</DesignStudioShell>
        </TooltipProvider>
      </body>
    </html>
  )
}
