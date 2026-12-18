import "./globals.css";
import { Gabarito, Onest } from "next/font/google";
import AuthProvider from "@/context/AuthProvider";
import ActiveStatus from "./components/ActiveStatus";
import JsonLd from "./components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/libs/site";

// Next 13.5 has no fallback-font metrics for Onest or Gabarito, so the
// automatic fallback adjustment is off; expect a small shift on font swap.
const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
  adjustFontFallback: false,
});

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-gabarito",
  display: "swap",
  adjustFontFallback: false,
});

export const viewport = {
  themeColor: "#4A1F73",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Every address that serves this page names the same one as its home,
  // so ?callbackUrl= and the old vercel.app domain don't split it.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" className={`${onest.variable} ${gabarito.variable}`}>
      <body className="font-sans">
        <JsonLd />
        <AuthProvider>
          {/* Inside the provider: it waits for a session before joining. */}
          <ActiveStatus />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
