"use client";

import React, { useRef } from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HERO_MEDIA_PLACEHOLDER } from "@/data/placeholders";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

export function HeroPortal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftWordRef = useRef<HTMLSpanElement | null>(null);
  const rightWordRef = useRef<HTMLSpanElement | null>(null);
  const scriptWordRef = useRef<HTMLSpanElement | null>(null);
  const metaLeftRef = useRef<HTMLDivElement | null>(null);
  const metaRightRef = useRef<HTMLDivElement | null>(null);
  const portalWrapRef = useRef<HTMLDivElement | null>(null);
  const portalInnerRef = useRef<HTMLDivElement | null>(null);
  const frameChromeRef = useRef<HTMLDivElement | null>(null);
  const shadowGuideRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const portalWrap = portalWrapRef.current;
      const portalInner = portalInnerRef.current;
      if (!section || !portalWrap || !portalInner) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const initialClip = isDesktop
            ? "inset(18% 35% 11% 35% round 28px)"
            : "inset(25% 12% 16% 12% round 24px)";

          gsap.set(portalWrap, { clipPath: initialClip });
          gsap.set(portalInner, { scale: 1 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: isDesktop ? "+=145%" : "+=115%",
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
            },
          });

          // 1. Parallax lateral de letras gigantes
          tl.to(
            leftWordRef.current,
            {
              xPercent: isDesktop ? -42 : -25,
              opacity: 0.15,
              ease: "none",
            },
            0
          )
            .to(
              rightWordRef.current,
              {
                xPercent: isDesktop ? 42 : 25,
                opacity: 0.15,
                ease: "none",
              },
              0
            )
            .to(
              scriptWordRef.current,
              {
                y: -60,
                opacity: 0,
                ease: "none",
              },
              0
            )
            .to(
              [metaLeftRef.current, metaRightRef.current],
              {
                y: 36,
                opacity: 0,
                ease: "none",
              },
              0
            )
            .to(
              shadowGuideRef.current,
              {
                opacity: 0,
                scale: 1.08,
                duration: 0.25,
                ease: "none",
              },
              0
            )
            // 2. Expansión del Portal hacia el 100% del viewport
            .to(
              portalWrap,
              {
                clipPath: "inset(0% 0% 0% 0% round 0px)",
                ease: "power2.inOut",
                duration: 0.85,
              },
              0
            )
            // 3. Zoom progresivo hacia la lente
            .to(
              portalInner,
              {
                scale: 1.12,
                ease: "power1.inOut",
                duration: 1,
              },
              0
            )
            .to(
              frameChromeRef.current,
              {
                opacity: 0,
                duration: 0.35,
                ease: "none",
              },
              0.45
            );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex h-screen min-h-[680px] w-full items-center justify-center overflow-hidden bg-white pt-20"
    >
      {/* Aura radial rosa pastel luminoso (#F7D1E6 -> #FFFFFF) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 54%, #F7D1E6 0%, rgba(247, 209, 230, 0.42) 34%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      {/* Composición tipográfica gigante de fondo */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-8">
        <div className="relative flex w-full flex-col items-center">
          <span
            ref={scriptWordRef}
            className="font-script pointer-events-none relative z-20 -mb-4 text-5xl text-[#57094C] sm:-mb-7 sm:text-7xl lg:text-8xl"
          >
            Fiorella Giannotto
          </span>

          <h1
            aria-label="Fiorella Giannotto - Social Media Portafolio"
            className="font-display pointer-events-none flex w-full items-center justify-between gap-4 text-[18vw] leading-[0.86] tracking-tight text-[#57094C] uppercase select-none sm:text-[14vw] lg:text-[168px]"
          >
            <span ref={leftWordRef} className="inline-block will-change-transform">
              SOCIAL
            </span>
            <span
              ref={rightWordRef}
              className="inline-block text-right will-change-transform"
            >
              MEDIA
            </span>
          </h1>
        </div>
      </div>

      {/* Guía de sombra exterior para el estado inicial del portal */}
      <div
        ref={shadowGuideRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] top-[25%] bottom-[16%] z-10 rounded-[24px] shadow-[0_30px_90px_rgba(87,9,76,0.22)] md:inset-x-[35%] md:top-[18%] md:bottom-[11%] md:rounded-[28px]"
      />

      {/* Contenedor Portal en primer plano: se expande con clip-path hasta 100% viewport */}
      <div
        ref={portalWrapRef}
        data-cursor="reel"
        data-cursor-text="EXPLORAR"
        className="absolute inset-0 z-20 overflow-hidden will-change-[clip-path]"
      >
        <div
          ref={portalInnerRef}
          className="relative flex h-full w-full items-center justify-center bg-[#FAF7FA] will-change-transform"
        >
          <PlaceholderMedia
            slot={HERO_MEDIA_PLACEHOLDER}
            variant="portal"
            className="h-full w-full !aspect-auto"
          />

          {/* Detalles de marco dispositivo que se desvanecen al hacer zoom */}
          <div
            ref={frameChromeRef}
            className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 md:inset-x-[35%] md:top-[18%] md:bottom-[11%] md:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0CA63] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#57094C] uppercase shadow-xs">
                <Sparkles className="h-3 w-3" />
                Portal Demo
              </span>
              <span className="h-2.5 w-14 rounded-full bg-[#57094C]/20" />
            </div>

            <div className="rounded-2xl border border-[#57094C]/15 bg-white/80 p-3.5 backdrop-blur-md">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#57094C]/70 uppercase">
                Hero Interactivo
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#57094C]">
                Haz scroll para activar la expansión del portal
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Micro-copy lateral inferior del Hero */}
      <div
        ref={metaLeftRef}
        className="pointer-events-none absolute bottom-7 left-5 z-30 hidden max-w-[26ch] md:block lg:left-10"
      >
        <p className="text-xs leading-relaxed font-medium text-[#57094C]/80">
          Estrategia editorial, contenido vertical y dirección estética diseñada
          para conectar marcas con comunidades reales.
        </p>
      </div>

      <div
        ref={metaRightRef}
        className="pointer-events-none absolute right-5 bottom-7 z-30 hidden items-center gap-2 md:flex lg:right-10"
      >
        <span className="text-[11px] font-bold tracking-[0.24em] text-[#57094C] uppercase">
          Scroll
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0CA63] text-[#57094C]">
          <ArrowDownRight className="h-4 w-4" />
        </span>
      </div>
    </section>
  );
}
