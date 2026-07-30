import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { LeadProvider } from "@/components/ui/LeadProvider";
import { asset } from "@/lib/asset";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_ORIGIN ?? "http://localhost:3000"),
  title: "upGrad — India's top upskilling platform",
  description:
    "Degrees, certifications, and courses from IIT, IIM, IIIT and top global universities, built for working professionals.",
  icons: { icon: asset("/brand/favicon.ico") },
  openGraph: {
    title: "upGrad — India's top upskilling platform",
    description:
      "Degrees, certifications, and courses from IIT, IIM, IIIT and top global universities, built for working professionals.",
    images: [asset("/brand/upgrad-og-share.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-ink">
        <LeadProvider>{children}</LeadProvider>
      </body>
    </html>
  );
}
