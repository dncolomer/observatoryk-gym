import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { GymProvider } from "@/components/GymProvider";
import { RegisterSW } from "@/components/RegisterSW";
import { getBasePath } from "@/lib/paths";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const base = getBasePath();

export const metadata: Metadata = {
  title: "Thinking Gym — Observatory-K",
  description:
    "Local-first cognitive workouts. Think out loud. No quizzes. 0 bytes leave this device.",
  applicationName: "Thinking Gym",
  manifest: `${base}/manifest.json`,
  appleWebApp: {
    capable: true,
    title: "Thinking Gym",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: `${base}/icon.svg`,
    apple: `${base}/icon-192.png`,
  },
};

export const viewport: Viewport = {
  themeColor: "#04080f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} h-dvh overflow-hidden antialiased`}
    >
      <body className="h-dvh overflow-hidden">
        <GymProvider>
          <RegisterSW />
          {children}
        </GymProvider>
      </body>
    </html>
  );
}
