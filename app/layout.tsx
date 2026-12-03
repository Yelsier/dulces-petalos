import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import { Header } from "@/components/header";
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
  title: {
    default: t("site.name"),
    template: t("site.titleTemplate", { siteName: t("site.name") }),
  },
  description: t("site.description", { siteName: t("site.name") }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={locale}
      className={`${nunito.variable} ${dmSans.variable} min-h-full overflow-y-scroll bg-neutral-200 scrollbar-thumb-neutral-600 scrollbar-track-neutral-200 antialiased`}
    >
      <body className="flex min-h-dvh flex-col pt-(--header-height) [--header-height:66px]">
        <Header />
        {children}
      </body>
    </html>
  );
}
