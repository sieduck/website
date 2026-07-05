import type { Metadata } from "next";
import { Libre_Baskerville, Lora, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sieduck — Data Science & ML Portfolio",
  description:
    "Third year data science student at the University of Melbourne. Machine learning projects: NLP, RAG systems, and statistical analysis — seeking ML/AI internship opportunities.",
  openGraph: {
    title: "Sieduck — Data Science & ML Portfolio",
    description:
      "Machine learning projects: NLP, RAG systems, and statistical analysis.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${lora.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body">{children}</body>
    </html>
  );
}
