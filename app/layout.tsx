import type { Metadata } from "next";
import "./globals.css";
import ClientOnly from "@/components/ClientOnly";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Artisan Brew | Premium Coastal Coffee Experience",
  description: "Luxury artisan coffee brand with coastal light blue and deep brown palette. Experience large cinematic coffee images, glossy magazine cards, and smooth scroll animations.",
  keywords: ["coffee", "artisan", "premium", "coastal", "luxury", "brew", "specialty coffee"],
  authors: [{ name: "Artisan Brew" }],
  openGraph: {
    type: "website",
    title: "Artisan Brew | Premium Coastal Coffee Experience",
    description: "Luxury artisan coffee brand with coastal light blue and deep brown palette.",
    images: ["/images/og-image.jpg"],
  },
  metadataBase: new URL("https://artisanbrew.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        <ClientOnly>
          <Cursor />
        </ClientOnly>
        {children}
      </body>
    </html>
  );
}
