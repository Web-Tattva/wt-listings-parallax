import { Inter, Outfit } from "next/font/google";

export const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

export const fontHeading = Outfit({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
