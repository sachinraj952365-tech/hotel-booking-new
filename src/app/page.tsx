import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SuitesSection from "@/components/sections/SuitesSection";
import FacilitiesSection from "@/components/sections/FacilitiesSection";
import StorySection from "@/components/sections/StorySection";
import AmenitiesSection from "@/components/sections/AmenitiesSection";
import DiningSection from "@/components/sections/DiningSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BookingSection from "@/components/sections/BookingSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <ExperienceSection />
      <SuitesSection />
      <FacilitiesSection />
      <AmenitiesSection />
      <DiningSection />
      <TestimonialsSection />
      <BookingSection />
    </>
  );
}
