"use client";

import React, { useRef, useState } from "react";
import {
  BarChart3,
  Clapperboard,
  Compass,
  PenTool,
  Sparkles,
  Users,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  PORTRAIT_PLACEHOLDER,
  SPECIALTY_PILLS,
  type SpecialtyPill,
} from "@/data/placeholders";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import { MagneticElement } from "@/components/ui/MagneticElement";

const ICON_MAP = {
  Compass,
  Clapperboard,
  Sparkles,
  Users,
  PenTool,
  BarChart3,
};

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedPill, setSelectedPill] = useState<SpecialtyPill>(
    SPECIALTY_PILLS[0]
  );

  const leftPills = SPECIALTY_PILLS.filter((p) => p.side === "left");
  const rightPills = SPECIALTY_PILLS.filter((p) => p.side === "right");

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // 1. Entrada enmascarada del titular
      gsap.from("[data-about-reveal]", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      // 2. Retrato central
      gsap.from("[data-about-portrait]", {
        scale: 0.9,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-stage]",
          start: "top 80%",
          once: true,
        },
      });

      // 3. Despliegue radial de cápsulas desde el centro vinculado al scroll
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.from("[data-pill-left]", {
          x: 90,
          scale: 0.78,
          opacity: 0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-stage]",
            start: "top 85%",
            end: "center 55%",
            scrub: 0.7,
          },
        });

        gsap.from("[data-pill-right]", {
          x: -90,
          scale: 0.78,
          opacity: 0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-stage]",
            start: "top 85%",
            end: "center 55%",
            scrub: 0.7,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from("[data-pill-mobile]", {
          y: 26,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-about-stage]",
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const renderPill = (pill: SpecialtyPill, attrName: string) => {
    const Icon = ICON_MAP[pill.iconName];
    const isActive = selectedPill.id === pill.id;

    return (
      <div
        key={pill.id}
        {...{ [attrName]: "true" }}
        data-pill-mobile="true"
        className="flex justify-center lg:block"
      >
        <MagneticElement strength={0.22} className="w-full lg:w-auto">
          <button
            type="button"
            onClick={() => setSelectedPill(pill)}
            onMouseEnter={() => setSelectedPill(pill)}
            data-cursor="pointer"
            className={`group flex w-full items-center gap-3.5 rounded-full px-5 py-3.5 text-left transition-all duration-300 lg:min-w-[270px] ${
              isActive
                ? "bg-[#57094C] text-white shadow-[0_14px_34px_rgba(87,9,76,0.28)] ring-2 ring-[#F0CA63]"
                : "bg-[#57094C] text-white/95 shadow-md hover:bg-[#160213]"
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#160213]/40 text-[#F0CA63] transition-transform duration-300 group-hover:scale-110">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-wide">
              {pill.title}
            </span>
          </button>
        </MagneticElement>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="quien-soy"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Cabecera editorial enmascarada */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="overflow-hidden">
            <span
              data-about-reveal
              className="font-script block text-4xl text-[#57094C] sm:text-5xl"
            >
              Identidad &amp; Especialidades
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              data-about-reveal
              className="font-display mt-1 text-5xl leading-[0.92] tracking-tight text-[#57094C] uppercase sm:text-7xl"
            >
              QUIÉN SOY YO
            </h2>
          </div>
          <div className="overflow-hidden">
            <p
              data-about-reveal
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#57094C]/80 sm:text-base"
            >
              Community Manager &amp; Estratega de Contenido enfocada en
              transformar la presencia digital de cada marca en una comunidad
              cohesiva, estética y rentable.
            </p>
          </div>
        </div>

        {/* Composición editorial centrada: 3 cápsulas izq + Retrato + 3 cápsulas der */}
        <div
          data-about-stage
          className="relative mt-14 grid grid-cols-1 items-center gap-8 lg:mt-20 lg:grid-cols-[1fr_340px_1fr] lg:gap-10"
        >
          {/* Columna izquierda */}
          <div className="order-2 flex flex-col gap-4 lg:order-1 lg:items-end lg:gap-6">
            {leftPills.map((pill) => renderPill(pill, "data-pill-left"))}
          </div>

          {/* Centro: Placeholder retrato recortado con aura rosa */}
          <div
            data-about-portrait
            className="relative order-1 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:order-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-80 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, #F7D1E6 0%, rgba(247,209,230,0) 72%)",
              }}
            />
            <div className="relative overflow-hidden rounded-[36px] border border-[#57094C]/15 bg-[#FAF7FA] p-2.5 shadow-[0_24px_64px_rgba(87,9,76,0.12)]">
              <PlaceholderMedia
                slot={PORTRAIT_PLACEHOLDER}
                variant="portrait"
                className="rounded-[28px]"
              />
            </div>
          </div>

          {/* Columna derecha */}
          <div className="order-3 flex flex-col gap-4 lg:items-start lg:gap-6">
            {rightPills.map((pill) => renderPill(pill, "data-pill-right"))}
          </div>
        </div>

        {/* Nota interactiva de la especialidad activa */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#57094C]/12 bg-[#FAF7FA] px-6 py-4 text-center">
          <span className="inline-block rounded-full bg-[#F0CA63] px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#57094C] uppercase">
            {selectedPill.title}
          </span>
          <p className="mt-2 text-sm font-medium text-[#57094C]/85">
            {selectedPill.shortNote}
          </p>
        </div>
      </div>
    </section>
  );
}
