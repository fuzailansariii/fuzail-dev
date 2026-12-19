import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import { THEME_COLORS, themeScript } from "@/lib/theme";
import { SITE } from "@/lib/site";
import { Toaster } from "sonner";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  // Link previews. The image comes from app/opengraph-image.tsx.
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitter,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jetbrains.variable} h-full antialiased overflow-x-hidden [scrollbar-gutter:stable]`}
    >
      <head>
        <meta name="theme-color" content={THEME_COLORS.dark} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <Providers>
          <Toaster
            toastOptions={{
              classNames: {
                toast:
                  "bg-s1! text-tx! border-gedge! rounded-[14px]! font-jb! text-[12.5px]!",
                description: "text-t2!",
              },
            }}
          />
          {children}
        </Providers>
      </body>
    </html>
  );
}
