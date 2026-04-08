import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quotick — Professional Quotes for Tradespeople",
  description: "Send professional quotes in 2 minutes. Your client approves from their phone. No app. No back-and-forth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
