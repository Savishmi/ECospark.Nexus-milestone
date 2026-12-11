import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ECOSPARK NEXUS | Intelligent Enterprise",
  description: "A connected, intelligent enterprise resource platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
