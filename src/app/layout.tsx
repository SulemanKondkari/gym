import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Best Gym in Wadala | New Life Fitness Club Mumbai",
  description: "Join New Life Fitness Club in Wadala, Mumbai. Premium gym with expert trainers, modern equipment, and transformation programs. Start your fitness journey today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Gym",
    "name": "New Life Fitness Club",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Wadala",
      "addressRegion": "Mumbai",
      "addressCountry": "IN"
    },
    "areaServed": "Wadala",
    "telephone": "+91XXXXXXXXXX"
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
