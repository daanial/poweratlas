import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/opening";
import "./globals.css";

// Only 400 and 700 exist: the browser maps 300/500 to regular and 600 to bold.
const abar = localFont({
  src: [
    { path: "./fonts/abar-regular.woff2", weight: "400" },
    { path: "./fonts/abar-bold.woff2", weight: "700" },
  ],
  variable: "--font-abar",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.titleFa} | ${site.titleEn}`,
  description: site.descriptionFa,
  openGraph: {
    title: site.titleFa,
    description: site.subtitleFa,
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${abar.variable} h-full`}>
      <body className="min-h-full font-sans antialiased">
        {children}
        <Footer />
        {/* GA4 (G-5QWSWF40P1) is configured inside this container: don't add gtag.js too, it double counts. */}
        {process.env.VERCEL_ENV === "production" && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MLRR2GX9');`}
          </Script>
        )}
      </body>
    </html>
  );
}
