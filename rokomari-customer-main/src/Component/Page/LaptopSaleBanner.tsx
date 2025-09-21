/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const slides = [
  { img: assets.hero1 },
  { img: assets.hero2 },
  { img: assets.hero3 },
  { img: assets.hero4 },
  { img: assets.hero5 },
];

const AUTOPLAY_MS = 5000;

const LaptopSaleBanner = () => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const len = slides.length;
  const next = () => setIndex((i) => (i + 1) % len);
  const prev = () => setIndex((i) => (i - 1 + len) % len);

  const start = () => {
    stop();
    timerRef.current = setInterval(next, AUTOPLAY_MS);
  };
  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    start();
    return stop;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (i: number) => setIndex(i);

  return (
    <div
      className="relative w-full  overflow-hidden rounded-lg"
      onMouseEnter={stop}
      onMouseLeave={start}
      role="region"
      aria-roledescription="carousel"
      aria-label="Laptop promotions"
    >
      {/* Slides wrapper */}
      <div className="relative w-full h-[120px] sm:h-[300px] md:h-[400px] lg:h-[300px]">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === index ? "opacity-100 z-20" : "opacity-0 z-10 pointer-events-none"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.img}
              alt={`Slide ${i + 1}`}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 100vw, 
                     (max-width: 768px) 100vw, 
                     (max-width: 1024px) 100vw, 
                     100vw"
            />
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        className="hidden sm:flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-shadow shadow-lg"
        onClick={prev}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        className="hidden sm:flex absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 hover:bg-black/60 text-white items-center justify-center transition-shadow shadow-lg"
        onClick={next}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Dots navigation */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
              i === index ? "bg-yellow-400 scale-125" : "bg-white/50 hover:scale-110"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default LaptopSaleBanner;
