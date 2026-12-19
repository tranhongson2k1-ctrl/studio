import type { ReactNode } from "react";
import { Barlow, Sofia_Sans_Extra_Condensed } from "next/font/google";

const sofiaDisplay = Sofia_Sans_Extra_Condensed({
  subsets: ["latin", "vietnamese"],
  weight: ["200", "400"],
  variable: "--font-darkroom-display",
  display: "swap",
});

const barlowBody = Barlow({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  variable: "--font-darkroom-body",
  display: "swap",
});

// Registration is intentionally independent from the main service website.
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${sofiaDisplay.variable} ${barlowBody.variable}`}>
      {children}
    </div>
  );
}
