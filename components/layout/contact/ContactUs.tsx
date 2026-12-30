"use client";
import SectionHeader from "@/components/layout/section-headers/SectionHeader";
import { useContactInfoData } from "@/features/hooks/landingPage/useContactInfoData";
import ContactCard from "./ContactCard";

export default function ContactUs() {
  const { contactInfo } = useContactInfoData();
  const { sectionHeader, contactOptions } = contactInfo;
  // create a custom hook to manage component state

  return (
    <section
      id="hero-contact"
      className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeader
        eyebrow={sectionHeader.heading}
        heading={sectionHeader.sub_heading}
        description={sectionHeader.text}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {contactOptions.map((option) => {
          const Icon = option.icon;

          return (
            <ContactCard
              key={option.id}
              Icon={Icon}
              eyebrow={option.eyebrow}
              title={option.title}
              description={option.description}
              href={option.href}
            />
          );
        })}
      </div>
    </section>
  );
}
