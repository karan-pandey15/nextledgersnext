import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RegionPopupHost from "./components/RegionSelect/RegionPopupHost";
import RegionSync from "./components/RegionSelect/RegionSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Next Ledgers: Your Streamlined Financial Solution",
  description:
    "Providing modern accounting & tax solutions through the perfect blend of AI-powered efficiency and personalised client attention so they are efficient, accurate, and ahead of a changing market. We serve globally to firms and direct businesses services like accounting, bookkeeping, taxation, payroll, advisory and virtual staffing solutions.",
  icons: {
    icon: [{ url: "/nextledgersico.ico", type: "image/x-icon" }],
    shortcut: "/nextledgersico.ico",
    apple: "/images/nextledgersico.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <RegionSync />
        <RegionPopupHost />
      </body>
    </html>
  );
}
