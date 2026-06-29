import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POLISHED | Premium Nail Atelier",
  description:
    "Bespoke manicures, Gel-X extensions, and sculptural nail art for the detail-obsessed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
