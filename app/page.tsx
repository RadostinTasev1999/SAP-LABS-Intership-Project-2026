import HeroAbout from "@/components/layout/about/HeroAbout";
import AppFooter from "@/components/layout/footer/Footer";
import NavWrapper from "@/components/layout/header/NavWrapper";
import AppHero from "@/components/layout/hero/Hero";
import HeroServiceInfo from "@/components/layout/hero/HeroServiceInfo";
import HeroTimeline from "@/components/layout/hero/HeroTimeline";

export default function Home() {
  return (
    <>
      {/* Header */}
      <NavWrapper />
      <main className="min-h-screen bg-cover bg-center bg-[url(/SiteBackgroundImage.png)] bg-fixed">
        {/* Hero Section */}
        <AppHero />
        {/* Company Service Process Info */}
        <HeroTimeline />

        {/* Company Service Principles */}
        <HeroAbout />
        {/* ? Statistics ?*/}

        {/* Car shipping price evaluation info */}
        <HeroServiceInfo />
      </main>
      <AppFooter />
    </>
  );
}
