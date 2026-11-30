import { Hero } from "@/components/home/Hero";
import { PromoReel } from "@/components/home/PromoReel";
import { ServicesSnapshot } from "@/components/home/ServicesSnapshot";
import { WhyGregs } from "@/components/home/WhyGregs";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HolidayTeaserFlyer } from "@/components/home/HolidayTeaserFlyer";
import { LiceFlyer } from "@/components/home/LiceFlyer";
import { DailyUpdates } from "@/components/home/DailyUpdates";
import { Reviews } from "@/components/home/Reviews";
import { BookingBand } from "@/components/home/BookingBand";
import { LocationPreview } from "@/components/home/LocationPreview";
import { BarberPoleDivider } from "@/components/layout/BarberPoleDivider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BarberPoleDivider />
      <HolidayTeaserFlyer />
      <ServicesSnapshot />
      <WhyGregs />
      <GalleryPreview />
      <LiceFlyer />
      <DailyUpdates />
      <PromoReel />
      <Reviews />
      <BookingBand />
      <LocationPreview />
      <BarberPoleDivider />
    </>
  );
}
