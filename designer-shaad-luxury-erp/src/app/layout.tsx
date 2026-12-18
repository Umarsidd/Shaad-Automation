import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#291820",
};

export const metadata: Metadata = {
  title: "DESIGNER SHAAD — Luxury Bridal & Groom Couture",
  description:
    "Lucknow based bespoke label in Vibhuti Khand, Gomti Nagar. Handcrafted bridal lehengas, royal sherwanis, and custom tailoring.",
  icons: {
    icon: "/media/logo.jpg",
    apple: "/media/logo.jpg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Designer Shaad",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#F8F3EA] text-[#291820]">
        {children}
      </body>
    </html>
  );
}
