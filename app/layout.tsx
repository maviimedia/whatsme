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
  title: "WhatsMe",
  description:
    "WhatsApp message templates with files and formatting, ready to share in one click.",
    icons: { icon: "/assets/logo.svg" },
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