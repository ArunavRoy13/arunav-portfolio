import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arunav Roy | Cyber Security Specialist",
  description:
    "Cybersecurity student at Parul University. Specializing in SOC, Threat Analysis, Ethical Hacking, and Network Security. Open to internships and entry-level roles.",
  keywords: [
    "Arunav Roy",
    "Cyber Security",
    "SOC Analyst",
    "Ethical Hacking",
    "Network Security",
    "Parul University",
    "Cybersecurity Portfolio",
  ],
  openGraph: {
    title: "Arunav Roy | Cyber Security Specialist",
    description:
      "Aspiring Cyber Security Specialist. SOC | Threat Analysis | Network Security",
    type: "website",
    url: "https://arunavroy.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arunav Roy | Cyber Security Specialist",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jetbrains.variable} ${rajdhani.variable}`}
    >
      <body className="bg-bg-primary text-text-primary font-mono antialiased">
        {children}
      </body>
    </html>
  );
}
