import { lazy, Suspense } from "react";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";

const ForWhom = lazy(() => import("@/components/ForWhom"));
const WhatYouWillLearn = lazy(() => import("@/components/WhatYouWillLearn"));
const Pricing = lazy(() => import("@/components/Pricing"));
const About = lazy(() => import("@/components/About"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Footer = lazy(() => import("@/components/Footer"));
const FloatingCTA = lazy(() => import("@/components/FloatingCTA"));

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-10">
      <TopBar />
      <Hero />
      <Suspense fallback={<div style={{ minHeight: 2400 }} aria-hidden="true" />}>
        <ForWhom />
        <WhatYouWillLearn />
        <div id="pricing">
          <Pricing />
        </div>
        <About />
        <FAQ />
        <Footer />
        <FloatingCTA />
      </Suspense>
    </div>
  );
}
