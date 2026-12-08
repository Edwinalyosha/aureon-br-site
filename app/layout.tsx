import type { Metadata } from "next";
import { Inter, Space_Mono, Nova_Square, Michroma } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { FirstTouch } from "@/components/features/FirstTouch";
import { Footer } from "@/components/layout/Footer";
import { CONTACT, SITE_URL } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const novaSquare = Nova_Square({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-nova-square",
  display: "swap",
});

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aureonnbridge.com"),
  title: {
    default: "Aureon Bridge | AI Receptionist for Auto Repair Shops",
    template: "%s | Aureon Bridge",
  },
  description:
    "An AI receptionist that answers the calls your auto repair shop misses, on your current number, and emails you who called and why. $69/month, 14 days free.",
  openGraph: {
    title: "Aureon Bridge — Bridge the Gap. Automate the Rest.",
    description:
      "Custom AI automation for businesses that want to run leaner without hiring more people.",
    url: "https://aureonnbridge.com",
    siteName: "Aureon Bridge",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable} ${novaSquare.variable} ${michroma.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Aureon Bridge",
              url: SITE_URL,
              email: CONTACT.email,
              telephone: CONTACT.phoneDisplay,
              ...(CONTACT.streetAddress && {
                address: {
                  "@type": "PostalAddress",
                  streetAddress: CONTACT.streetAddress,
                  ...(CONTACT.addressLocality ? { addressLocality: CONTACT.addressLocality } : {}),
                  addressCountry: "US",
                },
              }),
              openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
              description:
                "AI receptionist for independent auto repair shops: answers missed and after-hours calls on the shop's current number and emails the owner each message.",
              areaServed: {
                "@type": "AdministrativeArea",
                name: "Washington, D.C. Metropolitan Area",
              },
              serviceType: "AI phone answering service",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <FirstTouch />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Script id="aurea-chat-config" strategy="afterInteractive">
          {`window.AureaChatConfig = { account_id: "aureon_bridge", webhook_url: "https://chatbot.aureonnbridge.com/chat" };`}
        </Script>
        <Script
          src="https://chatbot.aureonnbridge.com/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
