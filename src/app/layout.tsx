import type { Metadata } from "next";
import { Dancing_Script, Oxygen } from "next/font/google";
import "./globals.css";
import "../styles/main.scss";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LenisProvider from "../components/LenisProvider";
import CartProvider from "../components/CartProvider";

const oxygen = Oxygen({
  variable: "--font-oxygen",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fashora | Online Fashion Store",
  description: "Modern eCommerce storefront for fashion products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oxygen.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white pt-25">
        <CartProvider>
          <LenisProvider>
            <Header />
            {children}
            <Footer />
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  );
}
