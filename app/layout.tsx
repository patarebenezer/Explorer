import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
 title: "Windows Explorer",
 description: "Created by Patar E. Siahaan",
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
  <html lang='en' suppressHydrationWarning>
   <body className='bg-gray-100'>{children}</body>
  </html>
 );
}
