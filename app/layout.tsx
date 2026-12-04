import type { Metadata } from "next";
import { outfit, geist, jetbrainsMono } from "@/lib/fonts";
import { ThemeProvider } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intezar Hussain | Full Stack Developer",
  description:
    "Full Stack Developer with 5+ years of experience building web products with React.js, Node.js, NestJS, and Laravel, plus LLM-powered applications with LangChain, RAG, and pgvector. Lahore, Pakistan.",
  keywords: [
    "Full Stack Developer",
    "React",
    "NestJS",
    "Laravel",
    "Node.js",
    "LangChain",
    "RAG",
    "Software Engineer",
    "Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Intezar Hussain" }],
  creator: "Intezar Hussain",
  openGraph: {
    title: "Intezar Hussain | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web products and LLM-powered applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Intezar Hussain | Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${geist.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
