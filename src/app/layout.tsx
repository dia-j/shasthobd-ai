import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "স্বাস্থ্য AI - Bangla Health Assistant",
  description: "Bangla AI symptom checker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}