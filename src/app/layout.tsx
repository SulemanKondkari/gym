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
  title: "Best Gym in Wadala | Modern Fitness Club Mumbai",
  description: "Join Modern Fitness Club in Wadala, Mumbai. Premium gym with expert trainers, modern equipment, and transformation programs. Start your fitness journey today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Gym",
    "name": "Modern Fitness Club",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1st Floor, Platinum Heights, R.A. Kidwai Road, Wadala West",
      "addressLocality": "Wadala",
      "addressRegion": "Mumbai",
      "postalCode": "400031",
      "addressCountry": "IN"
    },
    "areaServed": "Wadala",
    "telephone": "+91 91361 43210"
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
