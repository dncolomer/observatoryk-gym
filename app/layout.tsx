import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Source_Sans_3 } from "next/font/google";
import { GymProvider } from "@/components/GymProvider";
import { RegisterSW } from "@/components/RegisterSW";
import { getBasePath } from "@/lib/paths";
import "./globals.css";

const sans = Source_Sans_3({
  variable: "--font-sans-body",
  subsets: ["latin"],
});

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500"],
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
    statusBarStyle: "default",
  },
  icons: {
    icon: `${base}/icon.svg`,
    apple: `${base}/icon-192.png`,
  },
};

export const viewport: Viewport = {
  themeColor: "#eee3c8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable} h-dvh overflow-hidden antialiased`}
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
