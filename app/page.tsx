import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import LandsForSale from "@/components/LandsForSale";
import ExploreListings from "@/components/ExploreListings";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import MeetOurAgents from "@/components/MeetOurAgents";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutUs />
      <LandsForSale />
      <ExploreListings />
      <FAQ />
      <Testimonials />
      <MeetOurAgents />
    </main>
  );
}

