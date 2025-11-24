import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { RoundedButton } from "@/components/ui/RoundedButton";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Chantilly Booking",
  description:
    "Réserve un terrain de padel en 3 étapes simples au Chantilly Padel Academy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-brand-cream text-brand-navy`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-10 bg-brand-cream/90 backdrop-blur-sm border-b border-brand-blue/10">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-blue">
                  Chantilly Padel Academy
                </p>
                <p className="text-lg font-semibold text-brand-navy">
                  Chantilly Booking
                </p>
              </div>
              <RoundedButton href="/booking" variant="secondary">
                Réserver
              </RoundedButton>
            </div>
          </header>
          <main className="w-full flex-1 px-4 py-10 sm:px-6">
            <div className="mx-auto w-full max-w-5xl">{children}</div>
          </main>
          <footer className="bg-brand-navy text-brand-white">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Chantilly Padel Academy</p>
              <p>Appli mobile-friendly, pensée pour toute la famille.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
