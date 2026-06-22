import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Spice Route | Premium Indian Fine Dining",
  description:
    "Experience the finest Indian culinary journey at Spice Route. Where timeless Indian flavors meet modern luxury dining. Reserve your table today.",
  keywords: [
    "Indian restaurant",
    "fine dining",
    "Spice Route",
    "Indian cuisine",
    "luxury dining",
    "Hyderabadi biryani",
    "butter chicken",
    "Indian food",
  ],
  authors: [{ name: "Spice Route Restaurant" }],
  openGraph: {
    title: "Spice Route | Premium Indian Fine Dining",
    description:
      "Experience the finest Indian culinary journey. Where timeless Indian flavors meet modern luxury dining.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F0F0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-charcoal-900 text-ivory antialiased overflow-x-hidden">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(15,15,15,0.95)",
              border: "1px solid rgba(230,163,74,0.3)",
              color: "#F8F5F0",
            },
          }}
        />
      </body>
    </html>
  );
}
