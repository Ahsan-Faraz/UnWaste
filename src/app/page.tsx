import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { AuditContents } from "@/components/sections/AuditContents";
import { AuditForm } from "@/components/sections/AuditForm";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Problem } from "@/components/sections/Problem";
import { Proof } from "@/components/sections/Proof";
import { Solution } from "@/components/sections/Solution";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-900 focus:shadow-lift"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div id="top" />
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <AuditContents />
        <Proof />
        <WhyUs />
        <Faq />
        <FinalCta />
        <AuditForm />
      </main>
      <Footer />
      <StickyMobileCta />
      <RevealObserver />
      <SmoothScroll />
    </>
  );
}
