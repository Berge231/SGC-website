import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: {
    icon: "/Images/sgc_logo.png",
    apple: "/Images/sgc_logo.png",
  },
  title: "Spiderman Game Center Ltd | Kigali's Ultimate Kids & Family Fun Center",
  description:
    "Delivering safe, engaging, and memorable entertainment experiences in Masaka, Kigali, Rwanda. Arcade simulators, in-house bakery & restaurant, birthday party packages, and mobile playgrounds.",
  keywords: [
    "Spiderman Game Center Kigali",
    "Kids amusement park Rwanda",
    "Masaka Kigali family entertainment",
    "Birthday party venue Kigali",
    "Motorcycle racing simulator Kigali",
    "Mobile playground rental Rwanda",
  ],
  authors: [{ name: "Spiderman Game Center Ltd" }],
  openGraph: {
    title: "Spiderman Game Center Ltd | Premier Family Entertainment in Kigali",
    description: "Safe, engaging, and memorable entertainment for children and families in Masaka, Kigali, Rwanda.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-[#080d1a] text-slate-100 antialiased selection:bg-[#3460f0] selection:text-white">
        <div className="account-strip"><a href="/account">My account & requests</a><a href="/book">Book a visit or stay</a></div>
        {children}
      </body>
    </html>
  );
}
