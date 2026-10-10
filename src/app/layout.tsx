import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shloka Deep — Software Developer",
  description:
    "Portfolio of Shloka Deep, a Computer Science graduate from KIIT University building backends, systems, graphics and games — all 10 public repositories, skills and contact.",
  authors: [{ name: "Shloka Deep" }],
  openGraph: {
    title: "Shloka Deep — Software Developer",
    description:
      "CS graduate building systems, backends, graphics and games. Selected projects, skills and contact.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Shloka Deep — Software Developer",
    description:
      "CS graduate building systems, backends, graphics and games. Selected projects, skills and contact.",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("sd-theme");if(t==="light"){document.documentElement.classList.remove("dark")}else{document.documentElement.classList.add("dark")}}catch(e){document.documentElement.classList.add("dark")}}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="dark scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
