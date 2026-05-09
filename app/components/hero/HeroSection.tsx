"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GrainRain from "./GrainRain";
import Farmland3D from "./Farmland3D";
import HeroContent from "./HeroContent";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on scroll
      gsap.to(".perspective-container", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        rotateX: 45,
        scale: 1.1,
        y: -100,
      });

      // Text fade out on scroll
      gsap.to(".hero-ui", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "30% top",
          scrub: true,
        },
        opacity: 0,
        y: -50,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-[200vh] bg-emerald-950">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <Farmland3D />
        <GrainRain />
        <div className="hero-ui">
          <HeroContent />
        </div>
        {/* Soft Fog Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-emerald-950/80 via-transparent to-transparent pointer-events-none z-40" />
      </div>
    </section>
  );
}