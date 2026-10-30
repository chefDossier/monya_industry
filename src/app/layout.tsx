import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer"; // Ajout de l'import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monya Industrie | Solutions Gazières & Industrielles",
  description: "Expertise et fourniture d'équipements haute performance pour le secteur industriel et gazier. La sérénité dans vos besoins.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col  bg-white custom-scrollbar">
        <Header />
        
        <main className="flex-grow">
          {children}
        </main>

        <Footer /> {/* Le voilà ! */}
      </body>
    </html>
  );
}