import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, siteUrl } from "@/lib/seo/site";
import { locale, t } from "@/literals";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: t("site.name"),
  title: {
    default: t("site.name"),
    template: t("site.titleTemplate", { siteName: t("site.name") }),
  },
  description: t("site.description", { siteName: t("site.name") }),
  openGraph: {
    type: "website",
    title: t("site.name"),
    description: t("site.description", { siteName: t("site.name") }),
    siteName: t("site.name"),
    locale: "es_ES",
    url: absoluteUrl("/"),
    images: [{ url: absoluteUrl("/logo.png"), alt: t("site.name") }],
  },
  twitter: {
    card: "summary",
    title: t("site.name"),
    description: t("site.description", { siteName: t("site.name") }),
    images: [{ url: absoluteUrl("/logo.png"), alt: t("site.name") }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={locale}
      className={`${nunito.variable} ${dmSans.variable} min-h-full overflow-y-scroll bg-neutral-200 scrollbar-thumb-neutral-600 scrollbar-track-neutral-200 antialiased`}
    >
      <body className="flex min-h-dvh flex-col pt-(--header-height) [--header-height:66px]">
        <Header />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": absoluteUrl("/#organization"),
                name: t("site.name"),
                url: absoluteUrl("/"),
                logo: absoluteUrl("/logo.png"),
              },
              {
                "@type": "WebSite",
                "@id": absoluteUrl("/#website"),
                name: t("site.name"),
                url: absoluteUrl("/"),
                inLanguage: locale,
                publisher: { "@id": absoluteUrl("/#organization") },
              },
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}
