import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TailDash — Admin Dashboard UI Kit",
  description: "50+ production-ready Tailwind CSS dashboard components",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
