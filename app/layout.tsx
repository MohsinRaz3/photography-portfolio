import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohsin Raz – Photographer & DoP",
  description: "Freelance Photographer and Director of Photography based in Stockholm, Sweden.",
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
