"use client";

import { EnquiryProvider } from "./EnquiryContext";
import { CampaignHeader } from "./CampaignHeader";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { PortfolioSection } from "./PortfolioSection";
import { CustomerSegments } from "./CustomerSegments";
import { FeaturesSection } from "./FeaturesSection";
import { PricingSection } from "./PricingSection";
import { WhyChooseUs } from "./WhyChooseUs";
import { DevelopmentProcess } from "./DevelopmentProcess";
import { Testimonials } from "@/components/sections/Testimonials";
import { CampaignFaqSection } from "./FaqSection";
import { LeadSection } from "./LeadSection";
import { FinalCTA } from "./FinalCTA";
import { CampaignFooter } from "./CampaignFooter";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { EnquiryModal } from "./EnquiryModal";
import { CampaignAnalytics } from "@/components/seo/CampaignAnalytics";

export function CampaignPage() {
  return (
    <EnquiryProvider>
      <CampaignAnalytics />
      <CampaignHeader />
      <div>
        <HeroSection />
        <TrustStrip />
        <PortfolioSection />
        <CustomerSegments />
        <FeaturesSection />
        <PricingSection />
        <WhyChooseUs />
        <DevelopmentProcess />
        <Testimonials />
        <CampaignFaqSection />
        <LeadSection />
        <FinalCTA />
      </div>
      <CampaignFooter />
      <MobileStickyCTA />
      <EnquiryModal />
      {/* Spacer so the sticky bar never covers footer content on mobile */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </EnquiryProvider>
  );
}
