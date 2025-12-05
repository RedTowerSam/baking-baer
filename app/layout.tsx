import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Baking Baer Bakery | Custom Desserts & Food Truck in Central Illinois",
  description: "Handcrafted, made-from-scratch desserts including cheesecakes, cupcakes, and custom cakes. Serving Tazewell, Peoria, and surrounding Central Illinois counties.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <NavBar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

