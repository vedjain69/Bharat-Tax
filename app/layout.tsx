import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header"
import {ClerkProvider} from "@clerk/nextjs"
import { Toaster } from "@/components/ui/sonner"

//You are using inter font which is been taken directly from google fonts.
// here we are using its one of the variant that is latin
const inter= Inter({subsets:["latin"]});

export const metadata: Metadata = {
  title: "Bharat Tax AI",
  description: "Tax saving begins here",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={`${inter.className}`}>
        <Header/>
        {/* header */}
        <main className="min-h-screen"> {children} </main>
        <Toaster richColors/>
        {/*Footer */}
        <footer className="bg-green-100 py-12">
          <div className="container mx-auto text-center text-gray-800 px-4"> 
            <p>
              Made with Love ♥️ in Bharat
            </p>
          </div>
        </footer>
      </body>
    </html>
    </ClerkProvider>
  );
}
