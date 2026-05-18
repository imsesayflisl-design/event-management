import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/Navbar"
import { ToastNotification } from "@/components/ToastNotification"
import { ClerkProvider } from "@clerk/nextjs"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Event Manager",
  description: "Manage your events with ease",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950">
        <ClerkProvider afterSignInUrl="/dashboard" afterSignUpUrl="/dashboard">
          <Navbar />
          <main className="flex-1">{children}</main>
          <ToastNotification />
        </ClerkProvider>
      </body>
    </html>
  )
}
