import Header from "./components/Header";
import { GlobalLoadingProvider } from "./components/GlobalLoadingProvider";
import type { Metadata } from "next";
import { Caveat, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TeamTide",
  description: "Collaborative idea boards where teams add and drag sticky-note suggestions together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-slate-900">
        <GlobalLoadingProvider>
          <div className="tf-layout-shell tf-page-bg min-h-screen">
            <Header />
            <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-0 sm:px-6 lg:px-8">
              {children}
            </main>
          </div>
        </GlobalLoadingProvider>
      </body>
    </html>
  );
}
