import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Impact } from "@/components/sections/impact";
import { Story } from "@/components/sections/story";
import { Programs } from "@/components/sections/programs";
import { Volunteer } from "@/components/sections/volunteer";
import { Donation } from "@/components/sections/donation";
import { Testimonials } from "@/components/sections/testimonials";
import { Gallery } from "@/components/sections/gallery";
import { Future } from "@/components/sections/future";
import { News } from "@/components/sections/news";
import { FAQ } from "@/components/sections/faq";
import { BackToTop } from "@/components/ui/back-to-top";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Mission />
      <Impact />
      <Story />
      <Programs />
      <Volunteer />
      <Donation />
      <Testimonials />
      <Gallery />
      <Future />
      <News />
      <FAQ />
      <Footer />
      <BackToTop />
    </main>
  );
}
