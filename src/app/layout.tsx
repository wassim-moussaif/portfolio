import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { CursorMotion } from "@/components/CursorMotion";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-host-grotesk",
});

export const metadata: Metadata = {
  title: "Wassim Moussaif — AI Systems & MLOps Engineering",
  description:
    "Production AI Systems & MLOps Engineering portfolio of Wassim Moussaif. Available for a 6-month PFE internship starting February 2027 in Data Science, Machine Learning, or AI Engineering.",
  authors: [{ name: "Wassim Moussaif" }],
  keywords: [
    "Wassim Moussaif",
    "AI Systems Engineering",
    "MLOps",
    "Data Science",
    "Machine Learning",
    "PFE Internship 2027",
    "FastAPI",
    "PyTorch",
    "Docker",
  ],
  openGraph: {
    title: "Wassim Moussaif — AI Systems & MLOps Engineering",
    description:
      "Production AI Systems & MLOps Engineering dossier. Available for a 6-month PFE internship starting Feb 2027.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={hostGrotesk.variable}>
      <body className="bg-ground text-ink-primary font-sans antialiased">
        <CursorMotion />
        {children}
      </body>
    </html>
  );
}
