import React from "react";
import { ArrowRight, Leaf } from "lucide-react";

const HeroContent = () => {
  return (
    <div className="relative z-30 flex flex-col items-center justify-center min-h-screen text-center px-6">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
        <Leaf className="w-4 h-4 text-green-300" />
        <span className="text-sm font-medium text-white tracking-wide uppercase">The Future of Agriculture</span>
      </div>
      
      <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
        Cultivating <span className="text-amber-300">Intelligence.</span>
      </h1>
      
      <p className="max-w-2xl text-lg md:text-xl text-emerald-50 font-light leading-relaxed mb-10 opacity-90">
        Empowering modern farmers with server-first architectures and real-time 
        field analytics. Experience the fusion of tradition and technology.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="px-8 py-4 bg-white text-emerald-900 font-bold rounded-xl hover:bg-emerald-50 transition-colors flex items-center gap-2 shadow-2xl">
          Get Started <ArrowRight className="w-5 h-5" />
        </button>
        <button className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all">
          View Solutions
        </button>
      </div>
    </div>
  );
};

export default HeroContent;