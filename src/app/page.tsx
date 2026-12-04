import { ConsultationCta } from "@/components/public/cta";
import { HomeApproach } from "@/components/sections/home-approach";
import { HomeCredibility } from "@/components/sections/home-credibility";
import { HomeFaq } from "@/components/sections/home-faq";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeIndustries } from "@/components/sections/home-industries";
import { HomeInsights } from "@/components/sections/home-insights";
import { HomeIntro } from "@/components/sections/home-intro";
import { HomeServices } from "@/components/sections/home-services";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeCredibility />
      <HomeIntro />
      <HomeServices />
      <HomeIndustries />
      <HomeApproach />
      <HomeInsights />
      <HomeFaq />
      <ConsultationCta />
    </>
  );
}
