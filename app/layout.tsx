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
    default: `${profile.fullName} | AI/ML & GenAI Systems Engineer`,
    template: `%s | ${profile.fullName}`,
  },
  metadataBase: new URL(profile.portfolioUrl),
  description: profile.shortBio,
  openGraph: {
    title: `${profile.fullName} | AI/ML & GenAI Systems Engineer`,
    url: profile.portfolioUrl,
    siteName: "nirajkumardas.com.np",
    locale: "en_US",
    type: "website",
    description: profile.shortBio,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.fullName} — AI/ML & GenAI Systems Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | AI/ML & GenAI Systems Engineer`,
    description: profile.shortBio,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: profile.portfolioUrl,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: profile.portfolioUrl,
  image: `${profile.portfolioUrl}/og-image.png`,
  email: `mailto:${profile.email}`,
  jobTitle: "AI/ML & GenAI Systems Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.education.institution,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/Nirajd071",
    "https://www.linkedin.com/in/nirajd071/",
    profile.portfolioUrl,
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
