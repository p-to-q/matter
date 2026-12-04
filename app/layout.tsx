import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { getMatterSchemaOrgGraph } from "@/features/matter/public/schema-org";
import {
  MATTER_MANIFEST_URL,
  MATTER_OG_IMAGE_URL,
  MATTER_PRODUCT_DESCRIPTION,
  MATTER_PRODUCT_KEYWORDS,
  MATTER_PRODUCT_NAME,
  MATTER_PRODUCT_TITLE,
  MATTER_PUBLIC_ORIGIN,
  MATTER_SITE_URL,
} from "@/features/matter/public/site";

const departureMono = localFont({
  display: "swap",
  src: "../public/matter-ui/DepartureMono-Regular.woff2",
  variable: "--font-departure-mono",
  weight: "400",
});

const plantinNow = localFont({
  display: "swap",
  preload: false,
  src: "../public/matter-ui/PlantinNowVariable-Upright.woff2",
  variable: "--font-plantin-now",
  weight: "200 900",
});

const materialLatin = localFont({
  adjustFontFallback: false,
  declarations: [{
    prop: "unicode-range",
    value: "U+0020-007E,U+00A0-017F,U+0300-030D,U+030F-0313,U+0315,U+0318-0320,U+0323-032A,U+032C,U+032E-0332,U+0334,U+0337-033D,U+0340,U+0342-0345,U+034F,U+0357-0358,U+035C,U+035E-035F,U+0361,U+1E9E,U+2007,U+2009-200B,U+2010-201E,U+2020-2023,U+2026,U+202F-2033,U+2035,U+2039-203A,U+203C-203F,U+2044,U+2047-204A,U+20AC,U+2122",
  }],
  display: "swap",
  preload: false,
  src: "../public/matter-material/MatterMaterialLatin-Regular.woff2",
  variable: "--font-material-latin",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(MATTER_PUBLIC_ORIGIN),
  title: {
    default: MATTER_PRODUCT_TITLE,
    template: "%s | Matter",
  },
  description: MATTER_PRODUCT_DESCRIPTION,
  manifest: MATTER_MANIFEST_URL,
  applicationName: MATTER_PRODUCT_NAME,
  keywords: [...MATTER_PRODUCT_KEYWORDS],
  authors: [{ name: "[p → q]", url: "https://www.ptoq.io" }],
  creator: "[p → q]",
  publisher: "[p → q]",
  category: "design",
  formatDetection: { telephone: false },
  referrer: "no-referrer",
  openGraph: {
    type: "website",
    siteName: MATTER_PRODUCT_NAME,
    locale: "en_US",
    title: MATTER_PRODUCT_TITLE,
    description: MATTER_PRODUCT_DESCRIPTION,
    url: MATTER_SITE_URL,
    images: [{
      url: MATTER_OG_IMAGE_URL,
      width: 1200,
      height: 630,
      alt: MATTER_PRODUCT_TITLE,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: MATTER_PRODUCT_TITLE,
    description: MATTER_PRODUCT_DESCRIPTION,
    images: [MATTER_OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#d9dcde",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = getMatterSchemaOrgGraph();

  return (
    <html
      className={`${departureMono.variable} ${plantinNow.variable} ${materialLatin.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
