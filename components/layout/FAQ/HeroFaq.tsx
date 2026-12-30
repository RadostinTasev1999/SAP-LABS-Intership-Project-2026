"use client";
import SectionHeader from "@/components/layout/section-headers/SectionHeader";
import { useHeroFaqData } from "@/features/hooks/landingPage/useHeroFaqData";
import AdditionalInfo from "./AdditionalInfo";
import DetailsItem from "./DetailsItem";

export default function HeroFaq() {
  const { heroFaq } = useHeroFaqData();
  const { sectionHeader, faqItems, additionalInfo } = heroFaq;
  // create custom hook which manages component state
  //
  return (
    <section
      id="hero-faq"
      className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeader
        eyebrow={sectionHeader.heading}
        heading={sectionHeader.sub_heading}
        description={sectionHeader.text}
      />

      <div className="grid items-start gap-4 md:grid-cols-2">
        {faqItems.map((item, index) => (
          <DetailsItem
            key={item.id}
            index={index}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>

      <AdditionalInfo
        heading={additionalInfo.heading}
        text={additionalInfo.text}
        linkText={additionalInfo.linkText}
      />
    </section>
  );
}
