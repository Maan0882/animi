"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { PerspectiveCamera, Preload } from "@react-three/drei";

import Lighting from "./Lighting";
import RiceField from "./RiceField";
import WheatField from "./WheatField";
import FallingGrains from "./FallingGrains";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cameraRef.current || !containerRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      // Intro animation for camera
      gsap.fromTo(
        cameraRef.current!.position,
        { y: 6, z: 20 },
        { y: 3, z: 12, duration: 2.5, ease: "power3.out" }
      );
      
      // Intro animation for text
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, delay: 0.5, ease: "power3.out" }
      );
      
      // Scroll parallax
      gsap.to(cameraRef.current!.position, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        z: 20,
        y: 8,
      });

      // Text fade on scroll
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "30% top",
          scrub: true,
        },
        opacity: 0,
        y: -50,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[200vh] bg-[#1a110a]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* 3D Canvas */}
        <div className="absolute inset-0 w-full h-full">
          <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
            <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 5, 15]} fov={50} />
            <Suspense fallback={null}>
              <Lighting />
              {/* Ground */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#2d1b11" roughness={1} />
              </mesh>
              <RiceField count={3000} />
              <WheatField count={3000} />
              <FallingGrains count={600} />
              <Preload all />
            </Suspense>
          </Canvas>
        </div>

        {/* Text Overlay */}
        <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 pointer-events-none px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg tracking-tight">
            Cultivating the Future
          </h1>
          <p className="text-xl md:text-2xl text-white/90 drop-shadow max-w-2xl">
            Premium agriculture solutions for a modern world.
          </p>
        </div>

        {/* Gradient Overlay for blending with rest of page */}
        <div className="absolute inset-0 bg-linear-to-t from-[#1a110a] via-transparent to-transparent pointer-events-none z-20" />
      </div>
    </section>
  );
}
