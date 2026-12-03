import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prediction | SocialPred",
  description: "Join this crypto prediction on SocialPred.",
  openGraph: { title: "Join this prediction on SocialPred", type: "website" },
  twitter: { card: "summary_large_image", title: "Join this prediction on SocialPred" },
};

export default function PredictionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
