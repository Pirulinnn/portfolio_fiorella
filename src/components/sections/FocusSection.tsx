"use client";

import React, { useId, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  FOCUS_CONTENT,
  FOCUS_PORTRAIT_SIZE,
  FOCUS_PORTRAIT_URL,
  type RadialPillItem,
  type RichTextSegment,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";
import { ObjectiveIcon } from "@/components/ui/ObjectiveIcon";

const LEFT_ARC_OFFSETS = [
  "md:-mr-3 lg:-mr-6",
  "md:mr-6 lg:mr-12",
  "md:mr-6 lg:mr-12",
  "md:-mr-3 lg:-mr-6",
];

const RIGHT_ARC_OFFSETS = [
  "md:-ml-3 lg:-ml-6",
  "md:ml-6 lg:ml-12",
  "md:ml-6 lg:ml-12",
  "md:-ml-3 lg:-ml-6",
];

function GoldSparkle({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
        fill="#F0CA63"
      />
    </svg>
  );
}

function renderRichSegments(segments: RichTextSegment[]) {
  return segments.map((seg, idx) =>
    seg.bold ? (
      <strong key={idx} className="font-bold text-[#57094C]">
        {seg.text}
      </strong>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    )
  );
}

export function FocusSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const radialStageRef = useRef<HTMLDivElement | null>(null);
  const mvStageRef = useRef<HTMLDivElement | null>(null);
  const objectivesStageRef = useRef<HTMLDivElement | null>(null);
  const desktopLineRef = useRef<SVGPathElement | null>(null);
  const mobileLineRef = useRef<SVGLineElement | null>(null);

  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, "");

  const showPhoto = Boolean(FOCUS_PORTRAIT_URL) && !imgFailed;
  const leftPills = FOCUS_CONTENT.radialPills.filter((p) => p.side === "left");
  const rightPills = FOCUS_CONTENT.radialPills.filter(
    (p) => p.side === "right"
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // --- PARTE 1: ARCO RADIAL DE 8 CÁPSULAS ALREDEDOR DE FIORELLA ---
      gsap.fromTo(
        "[data-focus-portrait]",
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: radialStageRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-orbital-ring]",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: radialStageRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          "[data-arc-left]",
          { x: 110, scale: 0.7, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            stagger: 0.07,
            ease: "back.out(1.4)",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: radialStageRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          "[data-arc-right]",
          { x: -110, scale: 0.7, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            stagger: 0.07,
            ease: "back.out(1.4)",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: radialStageRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );

        if (mvStageRef.current) {
          gsap.fromTo(
            "[data-mv-divider]",
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              duration: 0.9,
              ease: "power3.inOut",
              clearProps: "transform",
              scrollTrigger: {
                trigger: mvStageRef.current,
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          "[data-arc-mobile]",
          { y: 20, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: "back.out(1.3)",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-arc-mobile-grid]",
              start: "top 86%",
              once: true,
            },
          }
        );

        if (mvStageRef.current) {
          gsap.fromTo(
            "[data-mv-divider-mobile]",
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.85,
              ease: "power3.inOut",
              clearProps: "transform",
              scrollTrigger: {
                trigger: mvStageRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });

      // --- PARTE 2: BLOQUE EDITORIAL DE MISIÓN Y VISIÓN ---
      if (mvStageRef.current) {
        gsap.fromTo(
          "[data-mv-col]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: mvStageRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      // --- PARTE 3: LÍNEA GUÍA SVG DE OBJETIVOS (SCRUB: 0.6) ---
      const stage = objectivesStageRef.current;
      if (stage) {
        const animateGuideStroke = (el: SVGGeometryElement | null) => {
          if (!el) return;
          const length = el.getTotalLength();
          gsap.set(el, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(el, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        };

        // Activar solo el trazado SVG visible según breakpoint
        mm.add("(min-width: 1024px)", () => {
          animateGuideStroke(desktopLineRef.current);
        });

        mm.add("(max-width: 1023px)", () => {
          animateGuideStroke(mobileLineRef.current);
        });

        const items = gsap.utils.toArray<HTMLElement>(
          "[data-objective-item]",
          stage
        );

        items.forEach((item) => {
          const nodeCircle = item.querySelector<HTMLElement>("[data-node-circle]");
          const nodePulse = item.querySelector<HTMLElement>("[data-node-pulse]");
          const card = item.querySelector<HTMLElement>("[data-objective-card]");

          const iconStrokes = gsap.utils.toArray<SVGGeometryElement>(
            "[data-icon-stroke]",
            item
          );
          iconStrokes.forEach((strokeEl) => {
            const len = strokeEl.getTotalLength();
            gsap.set(strokeEl, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 72%",
              once: true,
            },
          });

          if (nodeCircle) {
            tl.fromTo(
              nodeCircle,
              { scale: 0.72, opacity: 0.35 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.55,
                ease: "back.out(1.9)",
              },
              0
            );
          }

          if (nodePulse) {
            tl.fromTo(
              nodePulse,
              { scale: 0.9, opacity: 0.85 },
              {
                scale: 1.75,
                opacity: 0,
                duration: 0.9,
                ease: "power2.out",
              },
              0.08
            );
          }

          if (card) {
            tl.fromTo(
              card,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: "power3.out",
              },
              0.1
            );
          }

          const iconFrame = item.querySelector("[data-icon-frame]");
          const iconSparkle = item.querySelector("[data-icon-sparkle]");
          if (iconFrame) {
            tl.fromTo(
              iconFrame,
              { rotate: -28, scale: 0.75, transformOrigin: "50% 50%" },
              {
                rotate: 0,
                scale: 1,
                duration: 0.65,
                ease: "back.out(1.6)",
              },
              0.12
            );
          }
          if (iconSparkle) {
            tl.fromTo(
              iconSparkle,
              { scale: 0, rotate: -45, transformOrigin: "50% 50%" },
              {
                scale: 1,
                rotate: 0,
                duration: 0.55,
                ease: "back.out(2)",
              },
              0.24
            );
          }

          const iconRings = item.querySelectorAll("[data-icon-ring]");
          const iconNeedle = item.querySelector("[data-icon-needle]");
          if (iconRings.length) {
            tl.fromTo(
              iconRings,
              { scale: 0.5, opacity: 0, transformOrigin: "50% 50%" },
              {
                scale: 1,
                opacity: 1,
                stagger: 0.1,
                duration: 0.6,
                ease: "power3.out",
              },
              0.12
            );
          }
          if (iconNeedle) {
            tl.fromTo(
              iconNeedle,
              { rotate: -90, transformOrigin: "50% 50%" },
              { rotate: 0, duration: 0.7, ease: "back.out(1.6)" },
              0.18
            );
          }

          const linkLeft = item.querySelector("[data-icon-link-left]");
          const linkRight = item.querySelector("[data-icon-link-right]");
          const linkCore = item.querySelector("[data-icon-core]");
          if (linkLeft && linkRight) {
            tl.fromTo(
              linkLeft,
              { x: -5, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
              0.12
            ).fromTo(
              linkRight,
              { x: 5, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
              0.12
            );
          }
          if (linkCore) {
            tl.fromTo(
              linkCore,
              { scale: 0, transformOrigin: "50% 50%" },
              { scale: 1, duration: 0.4, ease: "back.out(2.2)" },
              0.3
            );
          }

          if (iconStrokes.length) {
            tl.to(
              iconStrokes,
              {
                strokeDashoffset: 0,
                duration: 0.75,
                ease: "power2.out",
              },
              0.12
            );
          }

          const iconPlay = item.querySelector("[data-icon-play]");
          const iconPeak = item.querySelector("[data-icon-peak]");
          if (iconPlay) {
            tl.fromTo(
              iconPlay,
              { scale: 0, transformOrigin: "50% 50%" },
              { scale: 1, duration: 0.45, ease: "back.out(2)" },
              0.35
            );
          }
          if (iconPeak) {
            tl.fromTo(
              iconPeak,
              { scale: 0, opacity: 0, transformOrigin: "29px 10.5px" },
              { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" },
              0.42
            );
          }
        });
      }

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const renderDesktopPill = (
    pill: RadialPillItem,
    index: number,
    side: "left" | "right"
  ) => {
    const isLeft = side === "left";
    const offsetClass = isLeft
      ? LEFT_ARC_OFFSETS[index]
      : RIGHT_ARC_OFFSETS[index];

    return (
      <div
        key={pill.id}
        {...(isLeft ? { "data-arc-left": "true" } : { "data-arc-right": "true" })}
        className={`will-change-transform ${offsetClass}`}
      >
        <div
          data-radial-pill
          data-cursor="active"
          className={`group/pill inline-flex items-center gap-3 rounded-full bg-[#57094C] px-5 py-3 text-white shadow-lg shadow-[#57094C]/15 ring-1 ring-[#F0CA63]/30 transition-all duration-300 select-none ${
            isLeft ? "hover:-translate-x-2" : "hover:translate-x-2"
          }`}
        >
          <span className="transition-transform duration-300 group-hover/pill:scale-110 group-hover/pill:rotate-90">
            <GoldSparkle className="h-3.5 w-3.5 shrink-0" />
          </span>
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap lg:text-sm">
            {pill.label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="enfoque"
      className="relative overflow-hidden bg-[#F8F4F8] py-24 sm:py-32"
    >
      {/* Textura sutil de grano fino editorial (opacity: 0.03) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.03]"
      >
        <filter id={`editorial-grain-${uid}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#editorial-grain-${uid})`}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= LOCKUP LEGIBLE SOBRE #F8F4F8 ================= */}
        <div className="text-center">
          <SectionLockup
            baseText={FOCUS_CONTENT.displayBase}
            scriptText={FOCUS_CONTENT.scriptOverlay}
            theme="light"
            surfaceColor="#F8F4F8"
            align="center"
          />
        </div>

        {/* ================= ARCO RADIAL DE 8 CÁPSULAS ================= */}
        <div
          ref={radialStageRef}
          className="relative mt-10 flex flex-col items-center md:mt-14 md:[&:has([data-radial-pill]:hover)_[data-radial-pill]:not(:hover)]:opacity-55"
        >
          {/* Profundidad radial ambiental detrás de Fiorella */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[580px] sm:w-[580px] lg:h-[680px] lg:w-[680px]"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(87, 9, 76, 0.14) 0%, rgba(240, 202, 99, 0.08) 40%, transparent 72%)",
            }}
          />

          {/* 2 Circunferencias concéntricas orbitales sutiles */}
          <div
            data-orbital-ring
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 hidden h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#57094C]/[0.12] md:block lg:h-[480px] lg:w-[480px]"
          />
          <div
            data-orbital-ring
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 hidden h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#57094C]/[0.12] md:block lg:h-[670px] lg:w-[670px]"
          />

          {/* Grid Desktop: Arco Izquierdo (4) + Foto Central (z-20) + Arco Derecho (4) */}
          <div className="relative grid w-full grid-cols-1 items-center gap-6 md:grid-cols-[1fr_minmax(250px,340px)_1fr] md:gap-4 lg:grid-cols-[1fr_minmax(320px,410px)_1fr] lg:gap-6">
            {/* Arco Izquierdo (Desktop) */}
            <div className="relative z-10 hidden flex-col items-end justify-center gap-6 md:flex lg:gap-8">
              {leftPills.map((pill, idx) =>
                renderDesktopPill(pill, idx, "left")
              )}
            </div>

            {/* Columna Central (z-20): Fotografía recortada */}
            <div
              data-focus-portrait
              className="relative z-20 mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[340px] lg:max-w-[410px]"
            >
              {showPhoto && FOCUS_PORTRAIT_URL ? (
                <Image
                  src={FOCUS_PORTRAIT_URL}
                  alt="Fiorella Giannotto en sesión de producción de contenido"
                  width={FOCUS_PORTRAIT_SIZE.width}
                  height={FOCUS_PORTRAIT_SIZE.height}
                  onError={() => setImgFailed(true)}
                  className="relative z-10 h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(87,9,76,0.16)] select-none"
                />
              ) : (
                <div
                  aria-label="Placeholder foto central Mi Enfoque"
                  className="relative z-10 flex aspect-[2/3] w-full flex-col items-center justify-center rounded-[32px] border border-[#57094C]/30 bg-white/70 p-6 text-center"
                >
                  <div className="h-20 w-20 rounded-full bg-[#57094C]/18" />
                  <div className="mt-4 h-36 w-44 rounded-t-[60px] bg-[#57094C]/15" />
                  <span className="mt-5 rounded-full bg-[#57094C] px-4 py-1 text-[10px] font-bold tracking-[0.2em] text-[#F0CA63] uppercase">
                    FOTO CENTRAL ENFOQUE
                  </span>
                </div>
              )}
            </div>

            {/* Arco Derecho (Desktop) */}
            <div className="relative z-10 hidden flex-col items-start justify-center gap-6 md:flex lg:gap-8">
              {rightPills.map((pill, idx) =>
                renderDesktopPill(pill, idx, "right")
              )}
            </div>
          </div>

          {/* Móvil (< 768px): 8 Cápsulas en cuadrícula simétrica de 2 columnas sin truncado */}
          <div
            data-arc-mobile-grid
            className="relative z-10 mt-8 grid w-full grid-cols-2 gap-2.5 md:hidden"
          >
            {FOCUS_CONTENT.radialPills.map((pill) => (
              <div
                key={pill.id}
                data-arc-mobile
                className="flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#57094C] px-3 py-2 text-white shadow-md shadow-[#57094C]/15 ring-1 ring-[#F0CA63]/30 sm:rounded-full sm:px-3.5"
              >
                <GoldSparkle className="h-3 w-3 shrink-0" />
                <span className="min-w-0 text-[11px] leading-tight font-semibold tracking-wide break-words sm:text-xs">
                  {pill.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= BLOQUE EDITORIAL: MISIÓN Y VISIÓN ================= */}
        <div
          ref={mvStageRef}
          className="relative mx-auto mt-20 max-w-6xl border-y border-[#57094C]/15 py-14 sm:mt-28 sm:py-16"
        >
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1px_1fr] md:gap-12 lg:gap-16">
            {/* Columna Misión */}
            <article data-mv-col className="relative overflow-hidden py-2">
              <span
                aria-hidden="true"
                className="font-display pointer-events-none absolute -top-4 -right-2 text-[92px] leading-none text-[#57094C] opacity-[0.04] uppercase select-none sm:text-[126px]"
              >
                {FOCUS_CONTENT.mission.watermark}
              </span>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#57094C]">
                    <GoldSparkle className="h-3 w-3" />
                  </span>
                  <h3 className="text-xs font-bold tracking-[0.25em] text-[#57094C] uppercase">
                    {FOCUS_CONTENT.mission.pill}
                  </h3>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#2A0825] sm:text-lg">
                  {renderRichSegments(FOCUS_CONTENT.mission.segments)}
                </p>
              </div>
            </article>

            {/* Línea divisoria fina 1px (horizontal en móvil, vertical en desktop) */}
            <div
              data-mv-divider-mobile
              aria-hidden="true"
              className="h-px w-full bg-[#57094C]/20 md:hidden"
            />
            <div
              data-mv-divider
              aria-hidden="true"
              className="hidden h-full w-px bg-[#57094C]/20 md:block"
            />

            {/* Columna Visión */}
            <article data-mv-col className="relative overflow-hidden py-2">
              <span
                aria-hidden="true"
                className="font-display pointer-events-none absolute -top-4 -right-2 text-[92px] leading-none text-[#57094C] opacity-[0.04] uppercase select-none sm:text-[126px]"
              >
                {FOCUS_CONTENT.vision.watermark}
              </span>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#57094C]">
                    <GoldSparkle className="h-3 w-3" />
                  </span>
                  <h3 className="text-xs font-bold tracking-[0.25em] text-[#57094C] uppercase">
                    {FOCUS_CONTENT.vision.pill}
                  </h3>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#2A0825] sm:text-lg">
                  {renderRichSegments(FOCUS_CONTENT.vision.segments)}
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* ================= RUTA DE OBJETIVOS ESTRATÉGICOS ================= */}
        <div id="objetivos" className="mt-24 scroll-mt-12 sm:mt-32">
          <div className="text-center">
            <SectionLockup
              baseText={FOCUS_CONTENT.objectivesHeader.displayBase}
              scriptText={FOCUS_CONTENT.objectivesHeader.scriptOverlay}
              theme="light"
              surfaceColor="#F8F4F8"
              align="center"
            />
          </div>

          <div
            ref={objectivesStageRef}
            className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
          >
            {/* Línea Guía SVG Orgánica en S (Desktop — eje central) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden h-full w-28 -translate-x-1/2 lg:block"
            >
              <defs>
                <linearGradient
                  id={`obj-grad-d-${uid}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#57094C" />
                  <stop offset="50%" stopColor="#57094C" />
                  <stop offset="85%" stopColor="#8E2A7F" />
                  <stop offset="100%" stopColor="#F0CA63" />
                </linearGradient>
              </defs>
              <path
                d="M60 0 C96 100, 24 100, 60 200 C96 300, 24 300, 60 400 C96 500, 24 500, 60 600 C96 700, 24 700, 60 800 C96 900, 24 900, 60 1000"
                fill="none"
                stroke="#57094C"
                strokeOpacity="0.15"
                strokeWidth="2.5"
              />
              <path
                ref={desktopLineRef}
                d="M60 0 C96 100, 24 100, 60 200 C96 300, 24 300, 60 400 C96 500, 24 500, 60 600 C96 700, 24 700, 60 800 C96 900, 24 900, 60 1000"
                fill="none"
                stroke={`url(#obj-grad-d-${uid})`}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Línea Guía SVG Vertical (Móvil — alineada a la izquierda en left-6) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 4 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 bottom-0 left-6 h-full w-1 -translate-x-1/2 sm:left-7 lg:hidden"
            >
              <defs>
                <linearGradient
                  id={`obj-grad-m-${uid}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#57094C" />
                  <stop offset="80%" stopColor="#57094C" />
                  <stop offset="100%" stopColor="#F0CA63" />
                </linearGradient>
              </defs>
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="1000"
                stroke="#57094C"
                strokeOpacity="0.15"
                strokeWidth="2.5"
              />
              <line
                ref={mobileLineRef}
                x1="2"
                y1="0"
                x2="2"
                y2="1000"
                stroke={`url(#obj-grad-m-${uid})`}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* 5 Nodos alternados izquierda/derecha en desktop */}
            <ol className="relative z-10 space-y-10 sm:space-y-14 lg:space-y-16">
              {FOCUS_CONTENT.objectives.map((objective, idx) => {
                const isLeft = idx % 2 === 0;

                return (
                  <li
                    key={objective.id}
                    data-objective-item
                    className="relative grid grid-cols-[48px_1fr] items-center gap-3.5 sm:grid-cols-[56px_1fr] sm:gap-5 lg:grid-cols-[1fr_96px_1fr] lg:gap-8"
                  >
                    <div
                      aria-hidden="true"
                      className={`hidden lg:block ${
                        isLeft ? "lg:order-3" : "lg:order-1"
                      }`}
                    />

                    <div className="relative order-1 flex items-center justify-center lg:order-2">
                      <span
                        data-node-pulse
                        aria-hidden="true"
                        className="pointer-events-none absolute h-12 w-12 rounded-full border-2 border-[#F0CA63] opacity-0 sm:h-14 sm:w-14"
                      />
                      <div
                        data-node-circle
                        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F0CA63] bg-[#57094C] shadow-[0_10px_28px_rgba(87,9,76,0.28)] sm:h-14 sm:w-14"
                      >
                        <ObjectiveIcon
                          kind={objective.iconKind}
                          className="h-6 w-6 sm:h-7 sm:w-7"
                        />
                      </div>
                    </div>

                    <div
                      className={`order-2 min-w-0 ${
                        isLeft ? "lg:order-1 lg:text-right" : "lg:order-3"
                      }`}
                    >
                      <div
                        data-objective-card
                        className="rounded-3xl border border-[#57094C]/12 bg-white/85 p-5 shadow-xs backdrop-blur-xs transition-shadow duration-300 hover:shadow-md sm:p-7"
                      >
                        <h3 className="font-display text-xl tracking-tight break-words text-[#57094C] uppercase sm:text-2xl xl:text-3xl">
                          {objective.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#2A0825]/85 sm:text-base">
                          {objective.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
