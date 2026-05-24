import { Hero } from "@/components/home/hero";
import { TrustMarquee } from "@/components/home/trust-marquee";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { GymEnvironment } from "@/components/home/gym-environment";
import { Programs } from "@/components/home/programs";
import { MembershipPlans } from "@/components/home/membership-plans";
import { TransformationStories } from "@/components/home/transformation-stories";
import { Testimonials } from "@/components/home/testimonials";
import { TrainersShowcase } from "@/components/home/trainers-showcase";
import { InstagramReels } from "@/components/home/instagram-reels";
import { FAQ } from "@/components/home/faq";
import { ContactCTA } from "@/components/home/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <WhyChooseUs />
      <GymEnvironment />
      <Programs />
      <MembershipPlans />
      <TransformationStories />
      <Testimonials />
      <TrainersShowcase />
      <InstagramReels />
      <FAQ />
      <ContactCTA />
    </>
  );
}
