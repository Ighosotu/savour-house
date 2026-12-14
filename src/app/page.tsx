import Hero from "@/components/home/Hero";
import BrandStory from "@/components/home/BrandStory";
import SignatureDishes from "@/components/home/SignatureDishes";
import SavourExperience from "@/components/home/SavourExperience";
import ChefsSpecial from "@/components/home/ChefsSpecial";
import Testimonials from "@/components/home/Testimonials";
import ReservationCTA from "@/components/home/ReservationCTA";
import LocationHours from "@/components/home/LocationHours";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <BrandStory />
      <SignatureDishes />
      <SavourExperience />
      <ChefsSpecial />
      <Testimonials />
      <ReservationCTA />
      <LocationHours />
    </>
  );
}
