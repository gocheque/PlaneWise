import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const title = "PlaneWise";
const description =
  "Fiche d’un avion à partir de son immatriculation — type, âge, photo de la cellule. planewise.io";

export const metadata: Metadata = {
  metadataBase: new URL("https://planewise.io"),
  title: {
    default: title,
    template: "%s · PlaneWise",
  },
  description,
  applicationName: "PlaneWise",
  authors: [{ name: "PlaneWise", url: "https://planewise.io" }],
  keywords: [
    "avion",
    "immatriculation",
    "tail number",
    "fiche avion",
    "PlaneWise",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://planewise.io",
    siteName: "PlaneWise",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
