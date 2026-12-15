import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import "remixicon/fonts/remixicon.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://whatsme.site"),
  title: "WhatsMe — WhatsApp Template Messages, Ready to Send in One Click",
  description:
    "Create reusable WhatsApp message templates with files, formatting and emojis, and share them to WhatsApp in one click. Free during beta — no card required.",
  keywords: [
    "WhatsApp templates",
    "WhatsApp message templates",
    "template messages",
    "share to WhatsApp",
    "WhatsApp business messages",
  ],
  openGraph: {
    type: "website",
    siteName: "WhatsMe",
    title: "WhatsMe — WhatsApp Template Messages, Ready to Send in One Click",
    description:
      "Create reusable WhatsApp message templates with files, formatting and emojis, and share them to WhatsApp in one click. Free during beta.",
    url: "https://whatsme.site",
    images: [{ url: "/assets/home-hero.png", alt: "WhatsMe app preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsMe — WhatsApp Template Messages, Ready to Send in One Click",
    description:
      "Create reusable WhatsApp message templates with files, formatting and emojis, and share them to WhatsApp in one click. Free during beta.",
    images: ["/assets/home-hero.png"],
  },
  robots: { index: true, follow: true },
  icons: {
  icon: [
      { url: "/assets/logo.png", type: "image/png", sizes: "512x512" },
      { url: "/assets/logo.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif",
          fontFamilyButtons: "Manrope, ui-sans-serif, system-ui, sans-serif",
          colorPrimary: "#25d366",
          colorForeground: "#101418",
          colorPrimaryForeground: "#101418",
          borderRadius: "8px",
        },
        elements: {
          formButtonPrimary:
            "bg-brand text-waink text-[15px] font-medium hover:bg-brandhover",
          card: "border border-waline shadow-none",
          footerActionLink: "text-branddark font-medium hover:text-branddark",
        },
      }}
    >
      <html lang="en" className={`${manrope.variable} h-full antialiased`}>
        <body className="min-h-full flex flex-col">
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}