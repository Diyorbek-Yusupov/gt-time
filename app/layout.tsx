import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GT Time - 24-Hour Clock",
  description: "A minimalist 24-hour clock with fixed timezone (UTC+5)",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
