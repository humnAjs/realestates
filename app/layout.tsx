import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Montserrat is great for headings (strong, professional)
const montserrat = Montserrat({ 
  subsets: ["latin"], 
  variable: "--font-montserrat" 
});

// Inter is the gold standard for clean, modern UI text
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

export const metadata: Metadata = {
  title: "RAFI Real Estates | Premium Property Solutions",
  description: "A legacy of 18 years in providing premium real estate solutions across Rawalpindi and Islamabad. Your comfort is our priority.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* Changed 'className="scroll-smooth"' to 'data-scroll-behavior="smooth"' */
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${montserrat.variable} ${inter.variable} font-sans bg-white text-slate-900 antialiased flex flex-col min-h-screen`}>
        <Navbar />
        {/* The flex-grow ensures the footer stays at the bottom on short pages */}
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}