import type { Metadata, Viewport } from "next";
import { Tajawal, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/context/LanguageContext";
import { QuickContactProvider } from "@/lib/context/QuickContactContext";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollRevealObserver } from "@/components/layout/ScrollRevealObserver";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { QuickContactModal } from "@/components/common/QuickContactModal";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-ibm", // Keep the same CSS variable for seamless Tailwind compatibility
  weight: ["300", "400", "500", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: { default: "Codely — Software Studio", template: "%s | Codely" },
  description: "Codely builds web platforms, mobile apps, dashboards, APIs, POS, ERP and custom business software across Egypt, Saudi Arabia, Oman and Jordan.",
  keywords: ["Codely", "software studio", "web development", "Flutter", "Laravel", "dashboards", "POS", "ERP", "business software"],
  openGraph: {
    title: "Codely — We Build. You Grow.",
    description: "Software teams for products, operations and business systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#0E2346] font-sans antialiased">
        <LanguageProvider>
          <QuickContactProvider>
            <Navbar />
            <ScrollRevealObserver />
            <main className="overflow-x-clip">{children}</main>
            <Footer />
            <FloatingActions />
            <QuickContactModal />
          </QuickContactProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
