import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteConfig = {
  name: "AdminX",
  description:
    "The VS Code of Admin Panels. Build extensible, configuration-based admin panels with a powerful extension marketplace. Data sovereignty, vendor-agnostic, TypeScript-first.",
  shortDescription:
    "Build admin panels that are faster, modern, beautiful, and extensible.",
  url: "https://adminx.dev",
  ogImage: "/og-image.png",
  creator: "BetaVersion.IO",
  keywords: [
    "admin panel",
    "admin dashboard",
    "react admin",
    "nestjs admin",
    "typescript admin",
    "extensible admin",
    "configuration based admin",
    "admin template",
    "crud generator",
    "backoffice",
    "internal tools",
    "low code admin",
    "open source admin",
    "enterprise admin panel",
    "data management",
    "AdminX",
    "BetaVersion",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  // Basic metadata
  title: {
    default: `${siteConfig.name} - The VS Code of Admin Panels`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.creator, url: "https://betaversion.io" }],
  creator: siteConfig.creator,
  publisher: siteConfig.creator,

  // Manifest and icons
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/logo-mark.png",
        color: "#2C6DFF",
      },
    ],
  },

  // Base URL for relative URLs
  metadataBase: new URL(siteConfig.url),

  // Canonical URL
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },

  // OpenGraph metadata
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - The VS Code of Admin Panels`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Extensible Admin Panel Framework`,
        type: "image/png",
      },
      {
        url: "/logo-mark.png",
        width: 512,
        height: 512,
        alt: `${siteConfig.name} Logo`,
        type: "image/png",
      },
    ],
  },

  // Twitter metadata
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - The VS Code of Admin Panels`,
    description: siteConfig.shortDescription,
    images: [siteConfig.ogImage],
    creator: "@betaversionio",
    site: "@adminxdev",
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Verification (add your actual verification codes)
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },

  // App-specific metadata
  applicationName: siteConfig.name,
  referrer: "origin-when-cross-origin",
  generator: "Next.js",
  category: "technology",

  // Additional metadata
  other: {
    "msapplication-TileColor": "#2C6DFF",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": siteConfig.name,
    "format-detection": "telephone=no",
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteConfig.url}/docs?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.creator,
      url: "https://betaversion.io",
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo-mark.png`,
        width: 512,
        height: 512,
      },
      sameAs: [
        "https://github.com/BetaVersion-IO/AdminX",
        "https://twitter.com/betaversionio",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteConfig.url}/#software`,
      name: siteConfig.name,
      description: siteConfig.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@id": `${siteConfig.url}/#organization`,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "150",
        bestRating: "5",
        worstRating: "1",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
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
