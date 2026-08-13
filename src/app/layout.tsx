import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";

import ClientWrapper from "@/components/ClientWrapper";
import PwaInstallPrompt from "@/components/PwaInstallPrompt";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const getBaseUrl = () => {
  let url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  // Fallback if user accidentally sets the env var to boolean string "true" or "false"
  if (url === 'true' || url === 'false' || url.trim() === '') {
    url = 'http://localhost:3000';
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `https://${url}`;
};

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: "Zavora Life — Healthcare AI Platform",
  description: "Platform Layanan Kesehatan Terpadu Berbasis AI, RAG, dan Interoperabilitas SATUSEHAT/FHIR",
  keywords: ["Healthcare", "EMR", "SATUSEHAT", "FHIR", "AI Medical Chatbot", "RAG", "Klinik PWA"],
  authors: [{ name: "Zavora Life Team" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Zavora Life",
  },
  openGraph: {
    title: "Zavora Life — All-in-One Health",
    description: "Digital health clinic app with Mistral AI Assistant.",
    url: "https://zavora-life.vercel.app",
    siteName: "Zavora Life",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                let theme = localStorage.getItem('theme');
                if (!theme) {
                  theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                document.documentElement.className = theme;
                document.documentElement.style.colorScheme = theme;
              } catch (e) {}
            `,
          }}
        />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body className={`${outfit.variable} antialiased bg-[#090d16] text-slate-100`}>
        <ClientWrapper>
          {children}
        </ClientWrapper>
        
        <PwaInstallPrompt />

        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(registration) {
                      console.log('ServiceWorker registration successful');
                    },
                    function(err) {
                      console.log('ServiceWorker registration failed: ', err);
                    }
                  );
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
