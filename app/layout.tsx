import type { Metadata } from "next";
import "./globals.css";
import GradualBlur from "@/components/GradualBlur";

export const metadata: Metadata = {
  title: "finalfantsay",
  description: "Site avec Garamond, Blur Text, Gradual Blur, Gradient Blinds",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {/* Top-of-page gradual blur overlay on scroll */}
        <GradualBlur maxBlurPx={14} fadeHeightPx={320} />
        {children}
      </body>
    </html>
  );
}
