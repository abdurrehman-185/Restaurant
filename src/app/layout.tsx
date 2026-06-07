import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AppProviders } from "@/context/AppProviders";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${siteConfig.restaurantName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.restaurantName}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.restaurantName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    type: "website",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.restaurantName,
    servesCuisine: siteConfig.cuisineType,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: siteConfig.mainAddress,
    priceRange: "$$",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };

  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full">
        <AppProviders>
          <Header />
          {children}
          <Footer />
        </AppProviders>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
