"use client";

import {  useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/common/navbar";
import { LandingPage } from "@/components/homepage/landingPage";
import { WinUpToo } from "@/components/homepage/WinUpToo";
import { Projection } from "@/components/homepage/projection";
import { WhyChooseUs } from "@/components/homepage/whyChooseUs";
import { WordOnTheStreet } from "@/components/homepage/wordOnThisStreet";
import { JoinEcosystem } from "@/components/homepage/joinEcosystem";
import { StartWinning } from "@/components/homepage/startWinning";
import { Latest } from "@/components/homepage/latest";
import { Advert } from "@/components/homepage/advert";
import { Footer } from "@/components/homepage/footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  const addToRefs = (el: HTMLElement | null, index: number) => {
    sectionsRef.current[index] = el;
  };

  return (
    <div className="bg-primary">
      <Navbar />
      <div ref={containerRef} className="snap-container">
        <main className="flex flex-col w-full">
          <section ref={(el) => addToRefs(el, 0)} className="snap-section w-full min-h-screen flex-shrink-0">
            <LandingPage />
          </section>

          <section ref={(el) => addToRefs(el, 1)} className="snap-section w-full min-h-screen flex-shrink-0">
            <WinUpToo />
          </section>

          <section ref={(el) => addToRefs(el, 2)} className="snap-section w-full min-h-screen flex-shrink-0">
            <Projection />
          </section>

          <section ref={(el) => addToRefs(el, 3)} className="snap-section w-full min-h-screen flex-shrink-0">
            <WhyChooseUs />
          </section>

          <section ref={(el) => addToRefs(el, 4)} className="snap-section w-full min-h-screen flex-shrink-0">
            <WordOnTheStreet />
          </section>

          <section ref={(el) => addToRefs(el, 5)} className="snap-section w-full min-h-screen flex-shrink-0">
            <JoinEcosystem />
          </section>

          <section ref={(el) => addToRefs(el, 6)} className="snap-section w-full min-h-screen flex-shrink-0">
            <StartWinning />
          </section>

          <section ref={(el) => addToRefs(el, 7)} className="snap-section w-full min-h-screen flex-shrink-0">
            <Latest />
          </section>

          <section ref={(el) => addToRefs(el, 8)} className="snap-section w-full min-h-screen flex-shrink-0">
            <Advert />
          </section>

          <section ref={(el) => addToRefs(el, 9)} className="snap-section w-full">
            <Footer />
          </section>
        </main>
      </div>
    </div>
  );
}
