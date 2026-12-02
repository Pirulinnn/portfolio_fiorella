"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenisContext } from "@/components/providers/LenisProvider";
import {
  ECOSYSTEM_TOOLS,
  SERVICE_PLANS,
  TRAJECTORY_ITEMS,
  type PlanCategoryKey,
  type PlanTier,
} from "@/data/placeholders";

function TiltPlanCard({
  tier,
  onSelect,
}: {
  tier: PlanTier;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      gsap.set(card, { transformPerspective: 950, transformStyle: "preserve-3d" });

      const rxTo = gsap.quickTo(card, "rotateX", {
        duration: 0.4,
        ease: "power3.out",
      });
      const ryTo = gsap.quickTo(card, "rotateY", {
        duration: 0.4,
        ease: "power3.out",
      });

      const handleMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rxTo(-py * 9);
        ryTo(px * 9);
      };

      const handleLeave = () => {
        rxTo(0);
        ryTo(0);
      };

      card.addEventListener("mousemove", handleMove);
      card.addEventListener("mouseleave", handleLeave);

      return () => {
        card.removeEventListener("mousemove", handleMove);
        card.removeEventListener("mouseleave", handleLeave);
      };
    },
    { scope: cardRef }
  );

  const isFeatured = Boolean(tier.featured);

  return (
    <div
      ref={cardRef}
      data-plan-card
      className={`flex h-full flex-col justify-between rounded-[30px] border p-7 transition-shadow duration-300 will-change-transform sm:p-8 ${
        isFeatured
          ? "border-[#57094C] bg-[#57094C] text-white shadow-[0_24px_60px_rgba(87,9,76,0.24)]"
          : "border-[#57094C]/12 bg-[#FAF7FA] text-[#57094C] shadow-xs hover:shadow-lg"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0CA63] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#57094C] uppercase">
            {isFeatured && <Sparkles className="h-3 w-3" />}
            {tier.badge}
          </span>
          <span
            className={`text-xs font-semibold ${
              isFeatured ? "text-white/75" : "text-[#57094C]/65"
            }`}
          >
            {tier.cadence}
          </span>
        </div>

        <h4 className="font-display mt-5 text-3xl tracking-tight uppercase">
          {tier.name}
        </h4>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isFeatured ? "text-white/80" : "text-[#57094C]/75"
          }`}
        >
          {tier.description}
        </p>

        <div className="mt-6 border-y border-current/12 py-4">
          <span
            className={`font-display text-4xl tracking-tight ${
              isFeatured ? "text-[#F0CA63]" : "text-[#57094C]"
            }`}
          >
            {tier.pricePlaceholder}
          </span>
        </div>

        <ul className="mt-6 space-y-3">
          {tier.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  isFeatured
                    ? "bg-[#F0CA63] text-[#57094C]"
                    : "bg-[#57094C] text-[#F0CA63]"
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
              <span className={isFeatured ? "text-white/90" : "text-[#57094C]/85"}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onSelect}
        data-cursor="dark-cta"
        data-cursor-text="CONSULTAR"
        className={`mt-8 w-full rounded-full py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-transform duration-200 hover:scale-[1.02] ${
          isFeatured
            ? "bg-[#F0CA63] text-[#57094C]"
            : "bg-[#57094C] text-white"
        }`}
      >
        Solicitar propuesta
      </button>
    </div>
  );
}

export function TrajectoryAndPlansSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const toggleWrapRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const btnIntegralRef = useRef<HTMLButtonElement | null>(null);
  const btnCreacionRef = useRef<HTMLButtonElement | null>(null);

  const [activeCategory, setActiveCategory] =
    useState<PlanCategoryKey>("gestion-integral");
  const { scrollTo } = useLenisContext();

  const currentPlanGroup = SERVICE_PLANS[activeCategory];

  // Animaciones de entrada Bento Grid
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.from("[data-bento-card]", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-bento-grid]",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-tool-chip]", {
        scale: 0.9,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "[data-tools-row]",
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  // Morphing del indicador tipo cápsula + transición de cards al alternar categoría
  useGSAP(
    () => {
      const activeBtn =
        activeCategory === "gestion-integral"
          ? btnIntegralRef.current
          : btnCreacionRef.current;
      const indicator = indicatorRef.current;

      if (activeBtn && indicator) {
        gsap.to(indicator, {
          x: activeBtn.offsetLeft - 6,
          width: activeBtn.offsetWidth,
          duration: 0.45,
          ease: "power3.inOut",
        });
      }

      gsap.fromTo(
        "[data-plan-card]",
        { y: 20, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  // Recalcular posición del indicador morphing al redimensionar pantalla
  useEffect(() => {
    const onResize = () => {
      const activeBtn =
        activeCategory === "gestion-integral"
          ? btnIntegralRef.current
          : btnCreacionRef.current;
      const indicator = indicatorRef.current;
      if (activeBtn && indicator) {
        gsap.set(indicator, {
          x: activeBtn.offsetLeft - 6,
          width: activeBtn.offsetWidth,
        });
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeCategory]);

  const scrollToFooter = () => {
    scrollTo("#contacto");
  };

  return (
    <section ref={sectionRef} className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Parte 1: Trayectoria & Herramientas */}
        <div id="trayectoria" className="scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-script block text-4xl text-[#57094C] sm:text-5xl">
              Metodología &amp; Ecosistema
            </span>
            <h2 className="font-display mt-1 text-5xl leading-[0.92] tracking-tight text-[#57094C] uppercase sm:text-7xl">
              TRAYECTORIA &amp; HERRAMIENTAS
            </h2>
          </div>

          {/* Bento Grid */}
          <div
            data-bento-grid
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {TRAJECTORY_ITEMS.map((item) => (
              <div
                key={item.id}
                data-bento-card
                className={`rounded-[28px] border p-7 sm:p-8 ${item.spanClass} ${
                  item.highlight
                    ? "border-[#57094C] bg-[#57094C] text-white"
                    : "border-[#57094C]/12 bg-[#FAF7FA] text-[#57094C]"
                }`}
              >
                <span className="inline-block rounded-full bg-[#F0CA63] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#57094C] uppercase">
                  {item.tag}
                </span>
                <h3 className="font-display mt-4 text-3xl tracking-tight uppercase">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 max-w-xl text-sm leading-relaxed ${
                    item.highlight ? "text-white/80" : "text-[#57094C]/75"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Herramientas del ecosistema */}
          <div
            data-tools-row
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {ECOSYSTEM_TOOLS.map((tool) => (
              <div
                key={tool.id}
                data-tool-chip
                className="flex items-center gap-3 rounded-2xl border border-[#57094C]/12 bg-white px-4 py-3.5 shadow-2xs"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#57094C] text-xs font-bold text-[#F0CA63]">
                  {tool.shortCode}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#57094C]">
                    {tool.name}
                  </p>
                  <p className="truncate text-[11px] text-[#57094C]/65">
                    {tool.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Parte 2: Módulo Interactivo de Planes */}
        <div id="planes" className="mt-28 scroll-mt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-script block text-4xl text-[#57094C] sm:text-5xl">
              Estructura de Servicios
            </span>
            <h2 className="font-display mt-1 text-5xl leading-[0.92] tracking-tight text-[#57094C] uppercase sm:text-7xl">
              PLANES A MEDIDA
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#57094C]/75">
              {currentPlanGroup.subtitle}
            </p>

            {/* Selector tipo cápsula con morphing */}
            <div className="mt-8 flex justify-center">
              <div
                ref={toggleWrapRef}
                role="tablist"
                aria-label="Categorías de planes"
                className="relative inline-flex items-center rounded-full border border-[#57094C]/15 bg-[#FAF7FA] p-1.5 shadow-inner"
              >
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 rounded-full bg-[#57094C] shadow-md"
                />
                <button
                  ref={btnIntegralRef}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === "gestion-integral"}
                  onClick={() => setActiveCategory("gestion-integral")}
                  data-cursor="pointer"
                  className={`relative z-10 rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-300 sm:px-7 ${
                    activeCategory === "gestion-integral"
                      ? "text-[#F0CA63]"
                      : "text-[#57094C]"
                  }`}
                >
                  Gestión Integral
                </button>
                <button
                  ref={btnCreacionRef}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === "creacion-contenido"}
                  onClick={() => setActiveCategory("creacion-contenido")}
                  data-cursor="pointer"
                  className={`relative z-10 rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-300 sm:px-7 ${
                    activeCategory === "creacion-contenido"
                      ? "text-[#F0CA63]"
                      : "text-[#57094C]"
                  }`}
                >
                  Creación de Contenido
                </button>
              </div>
            </div>
          </div>

          {/* Grid de Cards con Tilt 3D */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
            {currentPlanGroup.tiers.map((tier) => (
              <TiltPlanCard
                key={tier.id}
                tier={tier}
                onSelect={scrollToFooter}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
