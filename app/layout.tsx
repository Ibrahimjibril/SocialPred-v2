import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AppShell } from "@/components/AppShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  title: "SocialPred | Analyze. Discuss. Predict. Win.",
  description: "Social crypto intelligence and prediction network on Solana Devnet. Test tokens only.",
};
export const viewport: Viewport = { themeColor: "#0A0A0C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body><AppShell>{children}</AppShell></body>
    </html>
  );
}
