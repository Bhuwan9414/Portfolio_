import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhuwan Suthar | Backend Software Developer",
  description: "Bhuwan Suthar is a backend-focused software developer in Udaipur, building REST APIs, authentication systems, and workflow automation.",
  authors: [{ name: "Bhuwan Suthar" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
