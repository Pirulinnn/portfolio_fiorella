"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  Globe,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  PLANS_SECTION_CONTENT,
  SERVICE_PLANS,
  buildPlanWhatsAppUrl,
  type PlanCategoryKey,
  type PlanDeliverable,
  type PlanTier,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";

const TAB_KEYS: PlanCategoryKey[] = [
  "enfoque-audiovisual",
  "planes-integrales",
  "plan-distancia",
];

function DeliverableText({
  item,
  featured,
}: {
  item: PlanDeliverable;
  featured: boolean;
}) {
  if (!item.boldPrefix) {
    return <span>{item.text}</span>;
  }

  return (
    <span>
      <strong
        className={`font-semibold ${
          featured ? "text-[#F0CA63]" : "text-[#57094C]"
        }`}
      >
        {item.boldPrefix}
      </strong>
      {item.text}
    </span>
  );
}

function VerticalPlanCard({ tier }: { tier: PlanTier }) {
  const isFeatured = Boolean(tier.featured);
  const whatsappUrl = buildPlanWhatsAppUrl(tier.whatsappPlanName);

  return (
    <div data-plan-card className="h-full">
      <article
        data-cursor="active"
        className={`relative flex h-full flex-col justify-between rounded-3xl p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out sm:p-8 md:hover:-translate-y-[6px] ${
          isFeatured
            ? "border-2 border-[#F0CA63] bg-[#57094C] text-white shadow-[0_24px_60px_rgba(87,9,76,0.22)] md:hover:shadow-[0_32px_70px_rgba(87,9,76,0.3)]"
            : "border border-[#57094C]/20 bg-white text-[#2A0825] shadow-[0_14px_40px_rgba(87,9,76,0.06)] md:hover:border-[#57094C]/45 md:hover:shadow-[0_24px_54px_rgba(87,9,76,0.12)]"
        }`}
      >
        {/* Etiqueta superior RECOMENDADO en tarjetas destacadas */}
        {tier.recommendedLabel && (
          <span className="absolute -top-3.5 left-7 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#F0CA63] px-3.5 py-1 text-[10px] font-extrabold tracking-[0.2em] text-[#57094C] uppercase shadow-md">
            <Sparkles className="h-3 w-3" />
            {tier.recommendedLabel}
          </span>
        )}

        <div>
          {/* Insignia de entregable principal (sin precios) */}
          <span
            className={`inline-flex max-w-full items-center rounded-full px-3.5 py-1.5 text-center text-[10px] leading-snug font-bold tracking-[0.14em] whitespace-normal uppercase ${
              isFeatured
                ? "border border-[#F0CA63]/45 bg-[#160213]/40 text-[#F0CA63]"
                : "border border-[#57094C]/18 bg-[#EFE0ED] text-[#57094C]"
            }`}
          >
            {tier.deliverableBadge}
          </span>

          <h3
            className={`font-display mt-5 text-3xl tracking-tight uppercase sm:text-4xl ${
              isFeatured ? "text-white" : "text-[#57094C]"
            }`}
          >
            {tier.name}
          </h3>

          {tier.targetAudience && (
            <p
              className={`mt-2.5 text-sm leading-relaxed ${
                isFeatured ? "text-white/85" : "text-[#2A0825]/80"
              }`}
            >
              <span
                className={`font-semibold ${
                  isFeatured ? "text-[#F0CA63]" : "text-[#57094C]"
                }`}
              >
                Ideal para:{" "}
              </span>
              {tier.targetAudience}
            </p>
          )}

          <div
            className={`my-6 h-px w-full ${
              isFeatured ? "bg-white/15" : "bg-[#57094C]/12"
            }`}
          />

          <ul className="space-y-3">
            {tier.deliverables.map((item) => (
              <li
                key={`${item.boldPrefix ?? ""}${item.text}`}
                className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                  isFeatured ? "text-white/92" : "text-[#2A0825]/90"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    isFeatured
                      ? "bg-[#F0CA63] text-[#57094C]"
                      : "bg-[#57094C] text-[#F0CA63]"
                  }`}
                >
                  <Check className="h-3 w-3 stroke-[2.5]" />
                </span>
                <DeliverableText item={item} featured={isFeatured} />
              </li>
            ))}
          </ul>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="active"
          className={`group/cta mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-xs font-bold tracking-[0.16em] uppercase transition-all duration-200 hover:scale-[1.015] ${
            isFeatured
              ? "bg-[#F0CA63] text-[#57094C] hover:bg-[#f6da85]"
              : "bg-[#57094C] text-white hover:bg-[#3d0635]"
          }`}
        >
          <span>{PLANS_SECTION_CONTENT.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </a>
      </article>
    </div>
  );
}

function HorizontalRemotePlanCard({ tier }: { tier: PlanTier }) {
  const whatsappUrl = buildPlanWhatsAppUrl(tier.whatsappPlanName);

  return (
    <div data-plan-card>
      <article
        data-cursor="active"
        className="relative overflow-hidden rounded-3xl border-2 border-[#F0CA63] bg-[#57094C] p-6 text-white shadow-[0_24px_60px_rgba(87,9,76,0.24)] transition-[transform,box-shadow] duration-300 ease-out sm:p-10 md:hover:-translate-y-[6px] md:hover:shadow-[0_32px_72px_rgba(87,9,76,0.32)] lg:p-12"
      >
        {/* Resplandor decorativo sutil dentro de la tarjeta remota */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F0CA63]/12 blur-[80px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Columna Izquierda Interna */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F0CA63] px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.18em] text-[#57094C] uppercase shadow-sm">
              <Globe className="h-3.5 w-3.5" />
              {tier.deliverableBadge}
            </span>

            {tier.subtitleTag && (
              <p className="mt-5 text-[11px] font-bold tracking-[0.24em] text-[#F0CA63] uppercase">
                {tier.subtitleTag}
              </p>
            )}

            <h3 className="font-display mt-2 text-4xl leading-[0.95] tracking-tight text-white uppercase sm:text-5xl">
              {tier.name}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-white/85">
              Dirección creativa y gestión integral sin importar dónde te
              encuentres, con acompañamiento en cada etapa.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="active"
              className="group/cta mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F0CA63] px-6 py-3.5 text-center text-xs font-bold tracking-[0.16em] text-[#57094C] uppercase transition-all duration-200 hover:scale-[1.015] hover:bg-[#f6da85] sm:w-auto"
            >
              <span>{PLANS_SECTION_CONTENT.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </a>
          </div>

          {/* Columna Derecha Interna */}
          <div className="border-t border-white/15 pt-7 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#F0CA63] uppercase">
              Qué incluye esta modalidad
            </p>

            <ul className="mt-5 space-y-3.5">
              {tier.deliverables.map((item) => (
                <li
                  key={`${item.boldPrefix ?? ""}${item.text}`}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/92 sm:text-[15px]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0CA63] text-[#57094C]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <DeliverableText item={item} featured />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

export function PlansSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const cardsGridRef = useRef<HTMLDivElement | null>(null);
  const categoryDescRef = useRef<HTMLParagraphElement | null>(null);
  const transparencyRef = useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = useRef(false);

  const tabRefs = useRef<Record<PlanCategoryKey, HTMLButtonElement | null>>({
    "enfoque-audiovisual": null,
    "planes-integrales": null,
    "plan-distancia": null,
  });

  const [activeCategory, setActiveCategory] = useState<PlanCategoryKey>(
    "enfoque-audiovisual"
  );

  const uid = useId().replace(/:/g, "");
  const currentPlanGroup = SERVICE_PLANS[activeCategory];

  const handleSelectCategory = (key: PlanCategoryKey) => {
    if (key === activeCategory) return;
    hasInteractedRef.current = true;
    setActiveCategory(key);
  };

  // 1. Entrada inicial al viewport (tarjetas + cintillo de transparencia)
  useGSAP(
    () => {
      if (cardsGridRef.current) {
        gsap.fromTo(
          "[data-plan-card]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: cardsGridRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (transparencyRef.current) {
        gsap.fromTo(
          transparencyRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: transparencyRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  // 2. Indicador deslizante y transición fluida al cambiar de pestaña
  useGSAP(
    () => {
      const activeBtn = tabRefs.current[activeCategory];
      const indicator = indicatorRef.current;

      if (activeBtn && indicator) {
        if (hasInteractedRef.current) {
          gsap.to(indicator, {
            x: activeBtn.offsetLeft,
            y: activeBtn.offsetTop,
            width: activeBtn.offsetWidth,
            height: activeBtn.offsetHeight,
            duration: 0.42,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        } else {
          gsap.set(indicator, {
            x: activeBtn.offsetLeft,
            y: activeBtn.offsetTop,
            width: activeBtn.offsetWidth,
            height: activeBtn.offsetHeight,
          });
        }
      }

      if (hasInteractedRef.current) {
        if (categoryDescRef.current) {
          gsap.fromTo(
            categoryDescRef.current,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
              clearProps: "opacity,transform",
              overwrite: "auto",
            }
          );
        }

        gsap.fromTo(
          "[data-plan-card]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "opacity,transform",
            overwrite: "auto",
          }
        );

        // Recalcula offsets de secciones inferiores si cambia la altura de la pestaña
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    },
    { scope: sectionRef, dependencies: [activeCategory], revertOnUpdate: false }
  );

  // Sincronización exacta del indicador ante resize o carga de fuentes
  useEffect(() => {
    const syncIndicator = () => {
      const activeBtn = tabRefs.current[activeCategory];
      const indicator = indicatorRef.current;
      if (activeBtn && indicator) {
        gsap.set(indicator, {
          x: activeBtn.offsetLeft,
          y: activeBtn.offsetTop,
          width: activeBtn.offsetWidth,
          height: activeBtn.offsetHeight,
        });
      }
    };

    syncIndicator();
    window.addEventListener("resize", syncIndicator);

    let isCancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) syncIndicator();
      });
    }

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && tablistRef.current) {
      observer = new ResizeObserver(syncIndicator);
      observer.observe(tablistRef.current);
    }

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", syncIndicator);
      observer?.disconnect();
    };
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="planes"
      className="relative scroll-mt-8 overflow-hidden bg-[#F8F4F8] py-24 sm:py-32"
    >
      {/* Textura sutil de grano fino editorial (opacity: 0.03) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.03]"
      >
        <filter id={`plans-grain-${uid}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#plans-grain-${uid})`} />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= ENCABEZADO ================= */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionLockup
            baseText={PLANS_SECTION_CONTENT.displayBase}
            scriptText={PLANS_SECTION_CONTENT.scriptOverlay}
            theme="light"
            surfaceColor="#F8F4F8"
            align="center"
          />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#2A0825]/85 sm:text-base">
            {PLANS_SECTION_CONTENT.intro}
          </p>

          {/* ================= NAVEGACIÓN MORPHING TABS ================= */}
          <div className="mt-9 flex justify-center">
            <div
              ref={tablistRef}
              role="tablist"
              aria-label="Modalidades de planes"
              className="relative inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[28px] border border-[#57094C]/15 bg-[#EFE0ED] p-1.5 sm:rounded-full"
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#57094C] shadow-md"
              />
              {TAB_KEYS.map((key) => {
                const group = SERVICE_PLANS[key];
                const isSelected = activeCategory === key;
                return (
                  <button
                    key={key}
                    ref={(el) => {
                      tabRefs.current[key] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(key)}
                    data-cursor="active"
                    className={`relative z-10 inline-flex min-h-[46px] items-center justify-center rounded-full px-3.5 py-2.5 text-[11px] font-bold tracking-[0.1em] uppercase transition-colors duration-300 sm:min-h-[44px] sm:px-6 sm:text-xs sm:tracking-[0.12em] ${
                      isSelected
                        ? "text-white"
                        : "text-[#57094C] hover:text-[#3d0635]"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Descripción introductoria de la categoría activa */}
          <p
            ref={categoryDescRef}
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed font-medium text-[#57094C]/85 sm:text-[15px]"
          >
            {currentPlanGroup.description}
          </p>
        </div>

        {/* ================= TARJETAS DE PLAN ================= */}
        <div
          ref={cardsGridRef}
          className={`mt-10 grid grid-cols-1 gap-7 pt-3 lg:gap-7 ${currentPlanGroup.gridClass}`}
        >
          {currentPlanGroup.tiers.map((tier) =>
            tier.layout === "horizontal" ? (
              <HorizontalRemotePlanCard key={tier.id} tier={tier} />
            ) : (
              <VerticalPlanCard key={tier.id} tier={tier} />
            )
          )}
        </div>

        {/* ================= CINTILLO EDITORIAL DE TRANSPARENCIA ================= */}
        <div
          ref={transparencyRef}
          className="mt-14 rounded-2xl border border-[#57094C]/15 bg-[#EFE0ED] p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#57094C]/15">
            {/* Columna 1: Disponibilidad y Cupos Limitados */}
            <div className="flex items-start gap-4 md:pr-8">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#57094C] text-[#F0CA63]">
                <CalendarClock className="h-4 w-4" />
              </span>
              <div>
                <h4 className="text-xs font-bold tracking-[0.16em] text-[#57094C] uppercase">
                  {PLANS_SECTION_CONTENT.transparencyNotes.availabilityTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#2A0825]/85">
                  {PLANS_SECTION_CONTENT.transparencyNotes.availabilityText}
                </p>
              </div>
            </div>

            {/* Columna 2: Sobre la Gestión de Publicidad Paga */}
            <div className="flex items-start gap-4 border-t border-[#57094C]/15 pt-6 md:border-t-0 md:pt-0 md:pl-8">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#57094C] text-[#F0CA63]">
                <Megaphone className="h-4 w-4" />
              </span>
              <div>
                <h4 className="text-xs font-bold tracking-[0.16em] text-[#57094C] uppercase">
                  {PLANS_SECTION_CONTENT.transparencyNotes.adsTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#2A0825]/85">
                  {PLANS_SECTION_CONTENT.transparencyNotes.adsText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
