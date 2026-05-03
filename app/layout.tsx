import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Edward Edberg Halim",
  description: "PhD Student in Computer Science at UW-Madison. Research in Machine Learning and Computer Systems.",
  keywords: ["Computer Systems", "Machine Learning", "PhD", "UW-Madison", "Research"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-cyber-dark text-slate-200 antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <div className="bg-grid fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
