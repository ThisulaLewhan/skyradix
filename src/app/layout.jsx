import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import StructuredData from "@/components/MiscComponents/StructuredData";
import { GoogleAnalytics } from '@next/third-parties/google';
import Script from 'next/script';
import { Poppins } from 'next/font/google';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, FOUNDER } from "@/lib/seo";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

const HOME_TITLE = "Skyradix | Software, Web & Mobile App Development Company in Sri Lanka";
const HOME_DESCRIPTION = "Skyradix is a software development company in Colombo, Sri Lanka, founded by Thisula Lewhan. We build custom websites, mobile apps, SaaS platforms and ERP systems designed to help businesses grow.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | Skyradix",
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "./",
  },
  keywords: [
    "Skyradix",
    "Skyradix Solutions",
    "Thisula Lewhan",
    "Software development company Sri Lanka",
    "Custom software development Colombo",
    "Web development company Sri Lanka",
    "Mobile app development Sri Lanka",
    "SaaS platform development",
    "ERP solutions Sri Lanka",
    "UI/UX design agency Sri Lanka",
    "Gym management software",
  ],
  authors: [{ name: FOUNDER.name, url: FOUNDER.url }],
  creator: FOUNDER.name,
  publisher: SITE_NAME,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@skyradix",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the Search Console HTML-tag token to verify ownership
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans bg-primary-black text-foreground antialiased min-h-screen flex flex-col">
        <GoogleAnalytics gaId="G-9WN3Y71GTE" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=pub-7450672699713030"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}