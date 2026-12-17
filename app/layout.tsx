import "@/app/styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { incognito, gitlabmono } from "./assets/font/font";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";
import { Providers } from "./providers";
import { profile } from "./data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--inter",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.fullName} | AI & ML Systems Engineer`,
    template: `%s | ${profile.fullName}`,
  },
  metadataBase: new URL(profile.portfolioUrl),
  description: profile.shortBio,
  openGraph: {
    title: `${profile.fullName} | AI & ML Systems Engineer`,
    url: profile.portfolioUrl,
    siteName: "nirajd071.github.io",
    locale: "en_US",
    type: "website",
    description: profile.shortBio,
  },
  alternates: {
    canonical: profile.portfolioUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${incognito.variable} ${inter.className} ${gitlabmono.variable} dark:bg-zinc-900 bg-white dark:text-white text-zinc-800 antialiased`}
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
