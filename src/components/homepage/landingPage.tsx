"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export const LandingPage = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const heading1Ref = useRef<HTMLDivElement | null>(null);
  const heading2Ref = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /** Intro timeline for main texts */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from([heading1Ref.current, heading2Ref.current], {
        y: 80,
        opacity: 0,
        rotation: 5,
        scale: 0.9,
        duration: 1,
        ease: "power4.out",
        stagger: 0.15,
      })
        .from(
          textRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.5"
        )
        .from(
          buttonRef.current,
          {
            opacity: 0,
            scale: 0.8,
            y: 20,
            duration: 0.7,
            ease: "back.out(1.7)",
          },
          "-=0.4"
        );

      /** Floating animation for SVGs */
      imagesRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y: gsap.utils.random(-15, 15),
          x: gsap.utils.random(-10, 10),
          rotation: gsap.utils.random(-8, 8),
          duration: gsap.utils.random(3, 5),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.2,
        });
      });

      /** Subtle parallax on scroll */
      gsap.to(imagesRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addImageRef = (el: HTMLImageElement | null) => {
    if (el && !imagesRef.current.includes(el)) imagesRef.current.push(el);
  };

  return (
    <section
      ref={sectionRef}
      className="bg-custom-pattern bg-no-repeat w-full bg-cover p-0 min-h-[85vh] flex flex-col justify-center items-center relative mt-0 sm:mt-16 xl:mt-24 overflow-hidden"
    >
      <div className="w-11/12 lg:w-3/5 mx-auto flex flex-col justify-center items-center -translate-y-[5%] sm:-translate-y-[40%] lg:-translate-y-[30%] xl:-translate-y-[20%] 2xl:-translate-y-[40%]">
        <div
          ref={heading1Ref}
          className="w-[80%] xl:w-[80%] 2xl:w-[70%] text-center tracking-wider text-[30px] sm:text-[45px] lg:text-[40px] xl:text-[60px] 2xl:text-[70px] font-[900] py-6 lg:py-4 xl:py-6 border-2 border-lemonGreenBorder text-greenText bg-lemonGreen rounded-[35.65px] transform rotate-3 shadow-lg shadow-green-500/30"
        >
          <h1>The New way to</h1>
        </div>

        <div
          ref={heading2Ref}
          className="w-full tracking-tight sm:tracking-wider relative text-center text-[30px] sm:text-[45px] lg:text-[40px] xl:text-[60px] 2xl:text-[70px] font-[900] py-5 lg:py-4 xl:py-6 border-2 border-lightPinkBorder text-wineText bg-lightPink rounded-[35.65px] transform -rotate-3 shadow-lg shadow-pink-400/30"
        >
          <h1>Win Money on Sports</h1>
          <Image
            ref={addImageRef}
            src={"/assets/svg/blueflower.svg"}
            alt="tiktok"
            className="sm:h-auto h-14 absolute -left-10 -bottom-5 sm:-bottom-10"
            width={100}
            height={100}
          />
        </div>
      </div>

      <div className="translate-y-[20%] sm:-translate-y-[0%] xl:-translate-y-[20%] 2xl:-translate-y-[80%] flex flex-col gap-y-7">
        <p
          ref={textRef}
          className="w-fit text-center mx-auto text-sm lg:text-lg font-[500]"
        >
          Just pick <b>More</b> or <b>Less</b> on player stats and <br /> win up
          to <span className="text-secondary">100X your cash!</span>
        </p>

        <button
          ref={buttonRef}
          className="bg-secondary font-[700] text-black py-3.5 px-7 rounded-lg mx-auto w-fit text-center hover:scale-105 transition-transform duration-300"
        >
          Wanna play? Tap in 💸
        </button>
      </div>

      {/* Decorative Floating SVGs */}
      <Image
        ref={addImageRef}
        src={"/assets/svg/spiral.svg"}
        alt="spiral"
        className="absolute h-6 sm:h-auto left-[15%] top-[10%]"
        width={70}
        height={70}
      />
      <Image
        ref={addImageRef}
        src={"/assets/svg/abstractitem.svg"}
        alt="abstractitem"
        className="absolute h-6 sm:h-auto right-[25%] top-[15%] sm:top-[0%]"
        width={30}
        height={30}
      />
      <Image
        ref={addImageRef}
        src={"/assets/svg/spark.svg"}
        alt="spark"
        className="absolute h-16 sm:h-auto right-[1%] sm:right-[5%] bottom-[15%] sm:top-[3%]"
        width={200}
        height={200}
      />
      <Image
        ref={addImageRef}
        src={"/assets/svg/fire.svg"}
        alt="fire"
        className="absolute h-16 sm:h-auto left-[7%] bottom-[20%] 2xl:bottom-[35%]"
        width={100}
        height={100}
      />
      <Image
        ref={addImageRef}
        src={"/assets/svg/redspiral.svg"}
        alt="redspiral"
        className="absolute h-8 sm:h-auto right-[25%] bottom-[10%] sm:bottom-[35%] 2xl:bottom-[45%]"
        width={50}
        height={50}
      />
    </section>
  );
};
