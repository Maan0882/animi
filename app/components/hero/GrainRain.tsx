"use client";
import React, { useEffect, useRef } from "react";

const GrainRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let grains: Grain[] = [];

    class Grain {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speed: number = 0;
      rotation: number = 0;
      rotationSpeed: number = 0;
      type: "rice" | "wheat" = "rice";

      constructor(canvasWidth: number, canvasHeight: number) {
        this.reset(canvasWidth, canvasHeight, true);
      }

      reset(width: number, height: number, firstLoad = false) {
        this.x = Math.random() * width;
        this.y = firstLoad ? Math.random() * height : -20;
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 1.5 + 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.02;
        this.type = Math.random() > 0.5 ? "rice" : "wheat";
      }

      update(width: number, height: number) {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;
        if (this.y > height) {
          this.reset(width, height);
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.rotation);
        context.fillStyle = this.type === "rice" ? "#fef3c7" : "#fbbf24";
        
        context.beginPath();
        // Drawing a grain-like ellipse
        context.ellipse(0, 0, this.size, this.size * 2, 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      grains = Array.from({ length: 60 }, () => new Grain(canvas.width, canvas.height));
    };

    const animate = () => {
      // Re-check ctx for safety in the loop
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      grains.forEach((g) => {
        g.update(canvas.width, canvas.height);
        g.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-20" 
      style={{ touchAction: 'none' }}
    />
  );
};

export default GrainRain;