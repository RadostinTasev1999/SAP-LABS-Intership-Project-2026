import HeroAbout from "@/components/layout/about/HeroAbout";
import HeroFaq from "@/components/layout/FAQ/HeroFaq";
import ContactUs from "@/components/layout/contact/ContactUs";
import AppFooter from "@/components/layout/footer/Footer";
import NavWrapper from "@/components/layout/header/NavWrapper";
import AppHero from "@/components/layout/hero/Hero";
import HeroServiceInfo from "@/components/layout/hero/HeroServiceInfo";
import HeroTimeline from "@/components/layout/hero/HeroTimeline";
import HeroServices from "@/components/layout/services/HeroServices";

export default function Home() {
  return (
    <>
      {/* Header */}
      <NavWrapper />
      <main className="min-h-screen bg-cover bg-center bg-[url(/Gemini_Generated_Image_8d0c3d03f10780a1.jpeg)] bg-fixed">
        {/* Hero Section */}
        <AppHero />
        {/* Services section */}
        <HeroServices />
        {/* How it works section */}
        <HeroTimeline />

        {/* Company Service Principles */}
        <HeroAbout />
        {/* ? Statistics ?*/}

        {/* Car shipping price evaluation info */}
        <HeroServiceInfo />
        {/* Frequently asked questions */}
        <HeroFaq />
        {/* Contact */}
        <ContactUs />
      </main>
      <AppFooter />
    </>
  );
}
