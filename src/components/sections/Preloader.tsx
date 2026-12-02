"use client";

import React, { useCallback, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AnimatedBrandLogo } from "@/components/brand/AnimatedBrandLogo";
import { useLenisContext } from "@/components/providers/LenisProvider";

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { completePreloader } = useLenisContext();
  const [isExiting, setIsExiting] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  const handleLogoDrawn = useCallback(() => {
    setIsExiting(true);
  }, []);

  useGSAP(
    () => {
      if (!isExiting || !overlayRef.current) return;

      const tl = gsap.timeline({
        onComplete: () => {
          completePreloader();
          setIsUnmounted(true);
        },
      });

      tl.to(contentRef.current, {
        opacity: 0,
        y: -18,
        duration: 0.38,
        ease: "power2.in",
      }).to(
        overlayRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.12"
      );
    },
    { scope: overlayRef, dependencies: [isExiting] }
  );

  if (isUnmounted) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Pantalla de carga"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#160213] px-6"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center justify-center text-center"
      >
        <AnimatedBrandLogo
          mode="preloader"
          onComplete={handleLogoDrawn}
          className="w-[240px] sm:w-[330px]"
        />
        <p className="mt-4 text-[11px] font-medium tracking-[0.38em] text-[#F0CA63]/80 uppercase">
          Estrategia &amp; Contenido
        </p>
      </div>
    </div>
  );
}
