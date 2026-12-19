import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: { default: "Noumenologia", template: "%s | Noumenologia" },
  description:
    "Rigorous guides, essays and problem write-ups in philosophy, logic and mathematics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-6">
          <Link href="/" className="font-semibold">
            Noumenologia
          </Link>
          <nav className="flex gap-6">
            <Link href="/about">About</Link>
            <Link href="/philosophy">Philosophy</Link>
            <Link href="/math">Math</Link>
          </nav>
        </header>
        {children}

        <footer className="mx-auto max-w-3xl px-4 py-12 text-sm text-gray-500 ">
          &copy; {new Date().getFullYear()} Noumenologia
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
