"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const Farmland3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Swaying animation for fields
      gsap.to(".crop-stalk", {
        rotateZ: "3deg",
        duration: "2.5 + Math.random()",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.1, from: "random" },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-linear-to-b from-sky-400 to-emerald-500">
      {/* 3D Perspective Wrapper */}
      <div className="absolute inset-0 flex items-end justify-center perspective-[1500px]">
        <div className="relative w-[150%] h-[120%] bg-emerald-800 rotateX-[60deg] translate-y-[20%] flex">
          {/* Green Rice Side */}
          <div className="flex-1 bg-emerald-600/80 p-10 grid grid-cols-12 gap-2 border-r border-white/10">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="crop-stalk w-1 h-24 bg-green-400 rounded-full origin-bottom opacity-60" />
            ))}
          </div>
          {/* Golden Wheat Side */}
          <div className="flex-1 bg-amber-600/80 p-10 grid grid-cols-12 gap-2">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="crop-stalk w-1 h-24 bg-yellow-300 rounded-full origin-bottom opacity-60" />
            ))}
          </div>
        </div>
      </div>
      {/* Sunlight Flare */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-200/20 blur-[120px] rounded-full" />
    </div>
  );
};

export default Farmland3D;