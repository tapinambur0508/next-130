import type { Metadata } from "next";
import { Geist, Geist_Mono, BBH_Bogle } from "next/font/google";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import AuthProvider from "@/components/AuthProvider/AuthProvider";
import TanstackProvider from "@/components/TanstackProvider/TanstackProvider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = BBH_Bogle({
  weight: "400",
  variable: "--font-roboto",
  subsets: ["latin"],
  // No size-adjust metrics exist for this family. An explicit fallback skips that
  // lookup in Turbopack; adjustFontFallback does the same for the webpack loader.
  fallback: ["Arial"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "NoteHub",
  description: "Your notes keeper",
};

interface RootLayoutProps {
  children: React.ReactNode;
  modal: React.ReactNode;
}

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <TanstackProvider>
          <AuthProvider>
            <Header />
            <div className="flex flex-1 flex-col">
              {children}
              {modal}
            </div>
            <Footer />
          </AuthProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}
