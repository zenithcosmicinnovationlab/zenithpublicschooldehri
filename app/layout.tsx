import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import { SITE } from "@/lib/site";
import { getSchoolSchema, getOrganizationSchema, getFAQSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import "../styles/zenith.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – ${SITE.tagline} | Dehri, Bihar`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Zenith Public School",
    "best school in Dehri",
    "school Dehri Bihar",
    "CBSE school Dehri",
    "English medium school Dehri",
    "Hindi medium school Bihar",
    "LKG to Class 8",
    "school near Delhi Bus Stand Dehri",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { email: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} – ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: "/images/og-school.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} – ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE.url },
  verification: {},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schoolSchema = getSchoolSchema();
  const orgSchema = getOrganizationSchema();
  const faqSchema = getFAQSchema();

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-gray-800 antialiased">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
