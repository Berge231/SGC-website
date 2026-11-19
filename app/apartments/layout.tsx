import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ELITE Apartments | Luxury Accommodation at Spiderman Game Center Ltd",
  description:
    "Refined comfort and unmatched convenience. Modern, fully furnished residences tailored for family stays, weekend getaways, and extended visits in Masaka, Kigali, Rwanda.",
  keywords: [
    "ELITE Apartments Kigali",
    "Luxury accommodation Masaka Kigali",
    "Serviced apartments Rwanda",
    "Family apartments Kigali",
    "Spiderman Game Center apartments",
  ],
  openGraph: {
    title: "ELITE Apartments | Refined Comfort in Masaka, Kigali",
    description:
      "Modern, fully furnished luxury apartments seamlessly situated at Spiderman Game Center Ltd in Masaka, Kigali, Rwanda.",
  },
};

export default function ApartmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
