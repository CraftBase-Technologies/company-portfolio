import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CraftBase Technologies",
  description:
    "An independent creative studio building thoughtful digital experiences and brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html id="top" lang="en">
      <body>{children}</body>
    </html>
  );
}
