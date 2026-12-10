import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Marginalia — Independent Booksellers",
  description:
    "Discover beautiful books and independent stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        
        </body>
      
    </html>
  );
}