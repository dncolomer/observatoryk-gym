import type { Metadata, Viewport } from "next";
import { Bebas_Neue, JetBrains_Mono, Outfit } from "next/font/google";
import { GymProvider } from "@/components/GymProvider";
import { RegisterSW } from "@/components/RegisterSW";
import { getBasePath } from "@/lib/paths";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const base = getBasePath();

export const metadata: Metadata = {
  title: "Observatory-K Thinking Gym",
  description:
    "Local-first cognitive workouts. Think out loud. No quizzes. 0 bytes leave this device.",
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
  themeColor: "#05070d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bebas.variable} ${jetbrains.variable} h-dvh overflow-hidden antialiased`}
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
