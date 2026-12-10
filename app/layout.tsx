import type { Metadata } from "next";
import { JetBrains_Mono, Space_Mono, Syne } from "next/font/google";
import "./globals.css";
import AuroraBg from "@/components/layout/aurora-bg";
import Providers from "@/components/providers";
import { themeScript } from "@/components/ui/theme-toggle";
import { Toaster } from "sonner";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["700", "800"],
});

const mono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Fuzail - Full Stack Developer",
  description: "Personal website and portfolio",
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
      className={`${syne.variable} ${mono.variable} ${jetbrains.variable} h-full antialiased overflow-x-hidden`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <Providers>
          <AuroraBg />
          <Toaster />
          {children}
        </Providers>
      </body>
    </html>
  );
}
