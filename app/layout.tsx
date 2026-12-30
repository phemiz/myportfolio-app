import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const portfolioUrl = "https://myportfoli0-app.vercel.app";

export const metadata: Metadata = {
    metadataBase: new URL(portfolioUrl),
    title: {
        default: "Femi Adebayo | Cybersecurity Analyst & Full-Stack Developer",
        template: "%s | Femi Adebayo Portfolio",
    },
    description: "Portfolio of Femi Adebayo: cybersecurity training and lab projects in SIEM monitoring, SOC investigation and vulnerability assessment, alongside AI-assisted full-stack web development.",
    keywords: [
        "Femi Adebayo",
        "Cybersecurity Analyst",
        "SOC Analyst",
        "Security Monitoring",
        "SIEM",
        "Wazuh",
        "Incident Investigation",
        "Vulnerability Assessment",
        "Full-Stack Developer",
        "Next.js",
        "TypeScript",
        "Supabase",
        "Portfolio"
    ],
    authors: [{ name: "Femi Adebayo" }],
    creator: "Femi Adebayo",
    openGraph: {
        type: "website",
        locale: "en_NG",
        url: portfolioUrl,
        title: "Femi Adebayo | Cybersecurity Analyst & Full-Stack Developer",
        description: "Cybersecurity training, controlled lab projects and independently developed web applications.",
        siteName: "Femi Adebayo Portfolio",
    },
    twitter: {
        card: "summary_large_image",
        title: "Femi Adebayo | Cybersecurity Analyst & Full-Stack Developer",
        description: "Cybersecurity training, controlled lab projects and independently developed web applications.",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={cn(inter.variable, "bg-background font-sans antialiased")} suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
