"use client";

import React, { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CONDITIONS_CONTENT, SERVICE_CONDITIONS } from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";

export function ConditionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const accordionRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const hasToggledRef = useRef(false);

  const [openId, setOpenId] = useState<string | null>(
    SERVICE_CONDITIONS[0]?.id ?? null
  );

  const handleToggle = (id: string) => {
    hasToggledRef.current = true;
    setOpenId((prev) => (prev === id ? null : id));
  };

  // 1. Entrada al viewport (ScrollTrigger, once: true)
  useGSAP(
    () => {
      if (leftColRef.current) {
        gsap.fromTo(
          "[data-cond-left]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: leftColRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (accordionRef.current) {
        const lines = gsap.utils.toArray<HTMLElement>(
          "[data-cond-line]",
          accordionRef.current
        );
        gsap.fromTo(
          lines,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: "power3.inOut",
            clearProps: "transform",
            scrollTrigger: {
              trigger: accordionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );

        const rowTriggers = gsap.utils.toArray<HTMLElement>(
          "[data-cond-row-trigger]",
          accordionRef.current
        );
        gsap.fromTo(
          rowTriggers,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: accordionRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  // 2. Transición fluida de altura y opacidad del acordeón + ScrollTrigger.refresh()
  useGSAP(
    () => {
      let refreshScheduled = false;

      const scheduleRefresh = () => {
        if (refreshScheduled) return;
        refreshScheduled = true;
        ScrollTrigger.refresh();
      };

      SERVICE_CONDITIONS.forEach((item, index) => {
        const panel = panelRefs.current[item.id];
        if (!panel) return;
        const isOpen = openId === item.id;

        if (!hasToggledRef.current) {
          gsap.set(panel, {
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          });
          return;
        }

        if (isOpen) {
          gsap.to(panel, {
            height: "auto",
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
            onComplete: scheduleRefresh,
          });
        } else {
          gsap.to(panel, {
            height: 0,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
            onComplete:
              openId === null && index === SERVICE_CONDITIONS.length - 1
                ? scheduleRefresh
                : undefined,
          });
        }
      });
    },
    { scope: sectionRef, dependencies: [openId], revertOnUpdate: false }
  );

  return (
    <section
      ref={sectionRef}
      id="condiciones"
      className="relative scroll-mt-8 overflow-x-clip border-b border-[#57094C]/35 bg-[#160213] py-24 text-white sm:py-32"
    >
      {/* Resplandor ambiental morado muy sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 h-[340px] w-[340px] rounded-full bg-[#57094C]/22 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ================= COLUMNA IZQUIERDA (4 COLS — ENCABEZADO EDITORIAL) ================= */}
          <div ref={leftColRef} className="lg:sticky lg:top-28 lg:col-span-4">
            <div data-cond-left>
              <SectionLockup
                baseText={CONDITIONS_CONTENT.displayBase}
                scriptText={CONDITIONS_CONTENT.scriptOverlay}
                theme="dark"
                align="left"
                size="compact"
              />
            </div>

            <p
              data-cond-left
              className="mt-6 max-w-md text-sm leading-relaxed text-white/80 sm:text-base"
            >
              {CONDITIONS_CONTENT.intro}
            </p>

            {/* Línea decorativa fina en dorado #F0CA63/40 */}
            <div
              data-cond-left
              aria-hidden="true"
              className="mt-7 h-[1px] w-16 bg-[#F0CA63]/40"
            />
          </div>

          {/* ================= COLUMNA DERECHA (8 COLS — ACORDEÓN EDITORIAL) ================= */}
          <div ref={accordionRef} className="lg:col-span-8">
            {/* Línea superior de apertura */}
            <div
              data-cond-line
              aria-hidden="true"
              className="h-px w-full bg-white/15"
            />

            {SERVICE_CONDITIONS.map((item) => {
              const isOpen = openId === item.id;
              const buttonId = `cond-btn-${item.id}`;
              const panelId = `cond-panel-${item.id}`;

              return (
                <div key={item.id} className="group/row relative">
                  <div data-cond-row-trigger>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      data-cursor="active"
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F0CA63]/60 sm:gap-5 sm:py-7"
                    >
                      <span
                        className={`min-w-0 text-lg leading-snug font-semibold tracking-tight break-words transition-[transform,color] duration-300 ease-out sm:text-xl md:group-hover/row:translate-x-[8px] ${
                          isOpen
                            ? "text-[#F0CA63]"
                            : "text-white md:group-hover/row:text-[#F0CA63]/95"
                        }`}
                      >
                        {item.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-[#F0CA63]"
                      >
                        <Plus
                          className={`h-5 w-5 stroke-[1.75] transition-transform duration-300 ease-out ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </span>
                    </button>
                  </div>

                  {/* Contenido desplegable animado con GSAP */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    ref={(el) => {
                      panelRefs.current[item.id] = el;
                    }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pr-2 pb-6 text-sm leading-relaxed break-words text-white/78 sm:pr-8 sm:pb-7 sm:text-[15px]">
                      {item.detail}
                    </p>
                  </div>

                  {/* Línea divisoria inferior 1px con iluminación dorada sutil al hover */}
                  <div className="relative h-px w-full">
                    <div
                      data-cond-line
                      aria-hidden="true"
                      className="h-px w-full bg-white/15"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-[#F0CA63]/50 transition-opacity duration-300 ${
                        isOpen
                          ? "opacity-75"
                          : "opacity-0 md:group-hover/row:opacity-100"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
