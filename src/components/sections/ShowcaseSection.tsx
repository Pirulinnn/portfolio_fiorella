"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  IMPACT_METRICS,
  REEL_DEMOS,
  type ReelDemoItem,
} from "@/data/placeholders";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeReel, setActiveReel] = useState<ReelDemoItem | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReel]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // Entrada de cards 9:16
      gsap.from("[data-reel-card]", {
        y: 54,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-reel-grid]",
          start: "top 82%",
          once: true,
        },
      });

      // Parallax diferencial en desktop para las columnas pares
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to("[data-reel-stagger='even']", {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-reel-grid]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      // Animación count-up de métricas al entrar en pantalla
      const counters = gsap.utils.toArray<HTMLElement>("[data-countup]", section);
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? proxy.val.toFixed(decimals)
                : Math.round(proxy.val).toString();
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="trabajos"
      className="relative bg-[#FAF7FA] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Título de sección */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-script block text-4xl text-[#57094C] sm:text-5xl">
              Showcase Dinámico
            </span>
            <h2 className="font-display mt-1 text-5xl leading-[0.92] tracking-tight text-[#57094C] uppercase sm:text-7xl">
              TRABAJOS &amp; IMPACTO
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57094C]/80">
            Muro estructural de proyectos verticales 9:16 y bloque de resultados
            listos para recibir los clips y métricas reales de campaña.
          </p>
        </div>

        {/* Muro asimétrico de Reels 9:16 */}
        <div
          data-reel-grid
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7"
        >
          {REEL_DEMOS.map((reel, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={reel.id}
                data-reel-card
                data-reel-stagger={isEven ? "even" : "odd"}
                className={`group ${isEven ? "lg:mt-10" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  data-cursor="reel"
                  data-cursor-text="VER REEL"
                  className="relative block w-full overflow-hidden rounded-[26px] border border-[#57094C]/15 bg-white p-2 text-left shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_24px_54px_rgba(87,9,76,0.16)]"
                >
                  <div className="relative overflow-hidden rounded-[20px]">
                    <PlaceholderMedia
                      slot={reel.media}
                      variant="reel"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    >
                      <div className="absolute inset-0 flex items-center justify-center bg-[#160213]/0 transition-colors duration-300 group-hover:bg-[#160213]/15">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#57094C] text-[#F0CA63] opacity-90 shadow-lg transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </PlaceholderMedia>
                  </div>

                  <div className="px-2 pt-3.5 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F0CA63] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#57094C] uppercase">
                        {reel.metricBadge}
                      </span>
                      <span className="text-[11px] font-semibold text-[#57094C]/60">
                        {reel.durationLabel}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-[#57094C]">
                      {reel.code}
                    </h3>
                    <p className="text-xs font-medium text-[#57094C]/75">
                      {reel.title} • {reel.category}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bloque de Métricas y Resultados (3 columnas inspiradas en analítica) */}
        <div className="mt-20 rounded-[34px] border border-[#57094C]/12 bg-white p-6 shadow-xs sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#57094C]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="rounded-full bg-[#F0CA63] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#57094C] uppercase">
                Analítica &amp; Resultados (Demo)
              </span>
              <h3 className="font-display mt-3 text-3xl tracking-tight text-[#57094C] uppercase sm:text-4xl">
                IMPACTO MEDIBLE EN CADA CAMPAÑA
              </h3>
            </div>
            <p className="text-xs font-medium text-[#57094C]/70">
              Cifras estructurales animadas con count-up para validar el layout.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="flex flex-col justify-between rounded-3xl border border-[#57094C]/10 bg-[#FAF7FA] p-6"
              >
                <div>
                  <div className="inline-flex flex-col items-start rounded-2xl bg-[#57094C] px-5 py-3.5 text-white shadow-sm">
                    <span
                      data-countup
                      data-target={metric.value}
                      data-decimals={metric.decimals || 0}
                      data-prefix={metric.prefix || ""}
                      data-suffix={metric.suffix}
                      className="font-display text-4xl leading-none tracking-tight text-[#F0CA63] sm:text-5xl"
                    >
                      {metric.prefix || ""}0{metric.suffix}
                    </span>
                    <span className="mt-1.5 text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                      {metric.label}
                    </span>
                  </div>

                  <h4 className="mt-5 text-lg font-bold text-[#57094C]">
                    {metric.cardTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#57094C]/75">
                    {metric.cardDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal ligero para validar flujo interactivo de "VER REEL" */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista previa de ${activeReel.code}`}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#160213]/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-[30px] border border-[#F0CA63]/30 bg-white shadow-2xl sm:grid-cols-[260px_1fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Cerrar vista previa"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#57094C] text-[#F0CA63] transition-transform hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>

            <PlaceholderMedia
              slot={activeReel.media}
              variant="reel"
              className="h-full"
            />

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-[#F0CA63] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#57094C] uppercase">
                  {activeReel.code}
                </span>
                <h4 className="font-display mt-3 text-3xl text-[#57094C] uppercase">
                  {activeReel.title}
                </h4>
                <p className="mt-1 text-xs font-semibold tracking-wider text-[#57094C]/65 uppercase">
                  {activeReel.category} • {activeReel.durationLabel}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#57094C]/85">
                  {activeReel.summary}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-[#FAF7FA] p-4">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#57094C]/70 uppercase">
                  Resultado de referencia (Demo)
                </p>
                <p className="mt-1 text-base font-bold text-[#57094C]">
                  {activeReel.metricBadge}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
