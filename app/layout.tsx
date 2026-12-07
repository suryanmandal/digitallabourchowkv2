import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleTranslateProvider from "@/components/GoogleTranslateProvider";
import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Labour Chowk | India's Leading Construction Workforce Platform",
  description:
    "A disruption-driven construction workforce platform connecting contractors, builders, and verified skilled trades across India.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable}`}>
      <body className="font-sans min-h-screen bg-white text-[#1E1926] overflow-x-hidden flex flex-col">
        <GoogleTranslateProvider>
          {/* GLOBAL HEADER: Utility Bar, Brand Nav & Mega Menus */}
          <Header />

          {/* ACTIVE PAGE CONTENT */}
          <div className="flex-1 w-full">{children}</div>

          {/* GLOBAL FOOTER: Policies, Trades, Legal & Helplines */}
          <Footer />
        </GoogleTranslateProvider>
      </body>
    </html>
  );
}
