import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { AcquisitionAnalytics } from "@/components/analytics/acquisition-analytics";
import { SignupAcquisition } from "@/components/analytics/signup-acquisition";

import { Background } from "@/components/background";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { SoundFeedback } from "@/components/sound/sound-feedback";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Diariamente",
  description: "Registro emocional diario para pacientes y psicólogos",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Diariamente",
  },
  icons: {
    icon: "/icon.png?v=5",
    shortcut: "/favicon.ico?v=5",
    apple: "/apple-touch-icon.png?v=5",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="relative min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <ClerkProvider>
          <Background />
          <MotionProvider>
            <div className="relative z-10 flex min-h-full flex-1 flex-col">
              {children}
            </div>
          </MotionProvider>
          <Toaster richColors position="top-center" />
          <SoundFeedback />
          <ServiceWorkerRegister />
          <AcquisitionAnalytics />
          <SignupAcquisition />
        </ClerkProvider>
      </body>
    </html>
  );
}
