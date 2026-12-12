import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Girls' Night Jeopardy",
  description: "Christmas Edition Girls' Night Jeopardy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Playfair+Display:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-blush min-h-screen">{children}</body>
    </html>
  );
}
