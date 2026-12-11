import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./(website)/component/layout/Navbar/page";
import Footer from "./(website)/component/layout/Footer/page";

export const metadata: Metadata = {
  title: {
    default: "Foundry — Find good things from independent shops",
    template: "%s | Foundry",
  },
  description: "Discover thoughtful products and independent shops, all in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
