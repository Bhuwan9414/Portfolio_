import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Bhuwan Suthar | Backend Software Developer";
const description =
  "Bhuwan Suthar is a backend-focused software developer in Udaipur, building REST APIs, authentication systems, and backend integrations.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Bhuwan Suthar" }],
  keywords: ["Bhuwan Suthar", "backend developer", "Node.js", "Express", "PostgreSQL", "Redis", "REST APIs", "Udaipur"],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Bhuwan Suthar",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#10091a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
