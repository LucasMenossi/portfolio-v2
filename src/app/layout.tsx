import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucas-menossi-omega-sand.vercel.app"),

  title: {
    default: "Lucas Menossi",
    template: "%s | Lucas Menossi",
  },

  description:
    "Frontend-focused Fullstack Engineer specializing in SaaS, fintech, and scalable operational systems.",

  keywords: [
    "Frontend Engineer",
    "React",
    "TypeScript",
    "Next.js",
    "Fintech",
    "SaaS",
    "Fullstack Engineer",
  ],

  openGraph: {
    title: "Lucas Menossi",
    description:
      "Frontend-focused Fullstack Engineer specializing in SaaS and financial systems.",
    url: "https://lucas-menossi-omega-sand.vercel.app",
    siteName: "Lucas Menossi Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geist.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 focus:ring-offset-background"
        >
          Skip to content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
