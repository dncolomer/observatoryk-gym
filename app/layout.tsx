import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { GymProvider } from "@/components/GymProvider";
import { PhoneGate } from "@/components/PhoneGate";
import { RegisterSW } from "@/components/RegisterSW";
import { getBasePath } from "@/lib/paths";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const base = getBasePath();

export const metadata: Metadata = {
  title: "Observatory-K Thinking Gym",
  description:
    "Think out loud. Four cognitive workouts. Optional free account for streaks and analytics.",
  applicationName: "OK Gym",
  manifest: `${base}/manifest.json`,
  appleWebApp: {
    capable: true,
    title: "OK Gym",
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
          <PhoneGate>{children}</PhoneGate>
        </GymProvider>
      </body>
    </html>
  );
}
