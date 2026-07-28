import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kodex Byte — Digital Product Studio",
  description:
    "Kodex Byte builds web platforms, mobile apps, AI systems, brand design, and growth engines for companies ready to ship.",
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
