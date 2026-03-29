import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  description:
    "AI-powered digital marketing agency. 21 specialized AI agents delivering SEO, content, paid ads, and web development 24/7.",
  keywords: [
    "AI marketing agency",
    "digital marketing",
    "AI agents",
    "SEO services",
    "content marketing",
    "AI agency Thailand",
    "Koh Phangan",
  ],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
