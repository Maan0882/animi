"use client";
import HeroScene from "@/app/components/3d-scene/HeroScene";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen items-center justify-center font-sans overflow-hidden bg-[#1a110a]">
      {/* 3D Hero Scene */}
      <HeroScene />
      
      {/* Other sections would go here */}
      <div className="h-screen flex items-center justify-center text-white/50">
        <p>Scroll down to see the parallax effect.</p>
      </div>
    </div>
  );
}