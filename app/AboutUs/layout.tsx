"use client"
import "../globals.css";
import Static from "@/components/static";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Static title="About Us">
          {children}
        </Static>

      </body>
    </html>
  );
}
