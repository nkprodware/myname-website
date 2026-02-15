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
  title: "Nasar Khan | Senior Front-End Developer & Tech Lead",
  description:
    "Results-driven software engineer with 10+ years of experience building scalable web applications. Specializing in React, Next.js, and modern front-end architecture for enterprise organizations.",
  keywords: [
    "Front-End Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tech Lead",
    "Software Engineer",
  ],
  authors: [{ name: "Nasar Khan" }],
  openGraph: {
    title: "Nasar Khan | Senior Front-End Developer & Tech Lead",
    description:
      "Results-driven software engineer with 10+ years of experience building scalable web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
