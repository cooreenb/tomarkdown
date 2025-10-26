import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Editor",
  description: "A rich text editor built with Next.js and TipTap",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <div className="container mx-auto px-4 py-4">
              <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                Next.js Editor
              </h1>
            </div>
          </header>

          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>

          <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <div className="container mx-auto px-4 py-4">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Built with Next.js and TipTap
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
