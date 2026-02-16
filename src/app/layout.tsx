import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AstroBnB | Short-Term Rental Property Management",
  description:
    "We manage your short-term rentals so you earn passive income. Full-service property management with an 80/20 revenue split. Trusted across Canada.",
  keywords: [
    "short-term rental management",
    "Airbnb management",
    "property management Canada",
    "passive income",
    "vacation rental management",
  ],
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/logo.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "AstroBnB | We Manage Your Rentals. You Keep the Profits.",
    description:
      "Full-service short-term rental management with an 80/20 revenue split. Earn passive income without lifting a finger.",
    type: "website",
    locale: "en_CA",
    siteName: "AstroBnB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
