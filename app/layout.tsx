import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/context";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Khasan Djuraev - Frontend Developer Portfolio",
  description: "Professional portfolio of Khasan Djuraev, Frontend Developer specializing in React, Next.js, and TypeScript. 3+ years of experience building modern web applications.",
  keywords: "Frontend Developer, React, Next.js, TypeScript, Web Development, Portfolio, Khasan Djuraev",
  authors: [{ name: "Khasan Djuraev" }],
  openGraph: {
    title: "Khasan Djuraev - Frontend Developer",
    description: "Professional Frontend Developer Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
