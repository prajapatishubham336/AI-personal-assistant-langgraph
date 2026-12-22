import type { Metadata, ReactNode } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Personal Assistant | Created by Shubham",
  description: "Your multi-agent AI personal assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
