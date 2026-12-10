"use client";

import React, { useRef } from "react";
import {
  ArrowRight,
  Briefcase,
  Camera,
  Code2,
  Film,
  Globe,
  LayoutGrid,
  Rocket,
  Scissors,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  SOLUTIONS_CONTENT,
  type AdditionalServiceItem,
  type WebSolutionItem,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";

const WEB_ICON_MAP: Record<WebSolutionItem["iconName"], React.ElementType> = {
  Globe,
  Rocket,
  LayoutGrid,
  Briefcase,
  Code2,
};

const ADDITIONAL_ICON_MAP: Record<
  AdditionalServiceItem["iconName"],
  React.ElementType
> = {
  Film,
  Scissors,
  Camera,
};

function GoldSparkle({ className = "h-3 w-3" }: { className?: string }) {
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

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // 1. Encabezado con revelación enmascarada suave (sin recortar florituras cursivas al finalizar)
      gsap.fromTo(
        "[data-solutions-reveal]",
        { clipPath: "inset(0% 0% 100% 0%)", y: 24, opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath,opacity,transform",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        }
      );

      // 2. Ambas columnas con desplazamiento vertical sutil + cascada ligera de ítems internos
      if (gridRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.fromTo(
          "[data-solutions-col]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "opacity,transform",
          }
        ).fromTo(
          "[data-solution-item]",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          "-=0.45"
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="servicios-web"
      className="relative scroll-mt-8 overflow-hidden border-b border-[#57094C]/35 bg-[#160213] py-24 text-white sm:py-32"
    >
      {/* Resplandor ambiental muy sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/4 h-[380px] w-[380px] rounded-full bg-[#57094C]/25 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Encabezado de sección */}
        <div className="mx-auto max-w-3xl text-center">
          <div data-solutions-reveal className="px-4 pb-2">
            <SectionLockup
              baseText={SOLUTIONS_CONTENT.displayBase}
              scriptText={SOLUTIONS_CONTENT.scriptOverlay}
              theme="dark"
              align="center"
            />
          </div>
          <p
            data-solutions-reveal
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
          >
            {SOLUTIONS_CONTENT.subtitle}
          </p>
        </div>

        {/* Grid asimétrico de 12 columnas (7 + 5 en desktop, apilado en móvil) */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Columna Izquierda (7 columnas — Creación de Páginas Webs) */}
          <article
            data-solutions-col
            className="rounded-2xl border border-[#57094C]/50 bg-[#1F051B] p-6 sm:p-8 md:p-10 lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#57094C] px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase">
              <GoldSparkle className="h-3 w-3 shrink-0" />
              <span>{SOLUTIONS_CONTENT.webColumn.pill}</span>
            </span>

            <h3 className="font-display mt-5 text-3xl tracking-tight text-white uppercase sm:text-4xl">
              {SOLUTIONS_CONTENT.webColumn.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              {SOLUTIONS_CONTENT.webColumn.description}
            </p>

            {/* 5 Soluciones Web */}
            <ul className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {SOLUTIONS_CONTENT.webColumn.items.map((item) => {
                const Icon = WEB_ICON_MAP[item.iconName];

                return (
                  <li key={item.id} data-solution-item>
                    <div
                      data-cursor="active"
                      className="group/item flex items-start gap-4 py-4.5 transition-colors duration-300"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F0CA63]/25 bg-[#160213]/80 text-[#F0CA63] transition-all duration-300 md:group-hover/item:scale-105 md:group-hover/item:border-[#F0CA63]/70 md:group-hover/item:drop-shadow-[0_0_10px_rgba(240,202,99,0.55)]">
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="min-w-0 transition-transform duration-300 md:group-hover/item:translate-x-[6px]">
                        <h4 className="text-sm font-semibold text-white sm:text-base">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>

          {/* Columna Derecha (5 columnas — Servicios Adicionales) */}
          <article
            data-solutions-col
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A0317] p-6 sm:p-8 md:p-10 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center rounded-full border border-[#F0CA63]/40 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#F0CA63] uppercase">
                {SOLUTIONS_CONTENT.additionalColumn.pill}
              </span>

              <h3 className="font-display mt-5 text-3xl tracking-tight text-white uppercase sm:text-4xl">
                {SOLUTIONS_CONTENT.additionalColumn.title}
              </h3>

              {/* 3 Servicios Oficiales */}
              <ul className="mt-7 divide-y divide-white/10 border-t border-white/10">
                {SOLUTIONS_CONTENT.additionalColumn.items.map((item) => {
                  const Icon = ADDITIONAL_ICON_MAP[item.iconName];

                  return (
                    <li key={item.id} data-solution-item>
                      <div
                        data-cursor="active"
                        className="group/item flex items-start gap-4 py-5 transition-colors duration-300"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F0CA63]/25 bg-[#160213]/80 text-[#F0CA63] transition-all duration-300 md:group-hover/item:scale-105 md:group-hover/item:border-[#F0CA63]/70 md:group-hover/item:drop-shadow-[0_0_10px_rgba(240,202,99,0.55)]">
                          <Icon className="h-4 w-4" />
                        </span>

                        <div className="min-w-0 transition-transform duration-300 md:group-hover/item:translate-x-[6px]">
                          <h4 className="text-sm font-semibold text-white sm:text-base">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Cierre de tarjeta — CTA editorial limpio (área táctil >= 48px) */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <a
                href={SOLUTIONS_CONTENT.additionalColumn.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="active"
                className="group/cta inline-flex min-h-[48px] items-center gap-3 py-2 text-sm font-semibold tracking-wide text-[#F0CA63] transition-colors duration-300 hover:text-white"
              >
                <span className="border-b border-[#F0CA63]/45 pb-0.5 transition-colors group-hover/cta:border-white">
                  {SOLUTIONS_CONTENT.additionalColumn.ctaLabel}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
