"use client";

import React, { useId, useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  Globe,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  PLANS_SECTION_CONTENT,
  SERVICE_PLANS,
  buildPlanWhatsAppUrl,
  type PlanCategoryKey,
  type PlanDeliverable,
  type PlanTier,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";
import { useLenisContext } from "@/components/providers/LenisProvider";

const CATEGORY_ORDER: PlanCategoryKey[] = [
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
  const whatsappUrl = buildPlanWhatsAppUrl(tier.whatsappPlanName, tier.price);
  const ctaText = tier.ctaLabel ?? PLANS_SECTION_CONTENT.ctaLabel;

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
          {/* Insignia de entregable principal */}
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

          {/* Bloque de precio oficial en Euros */}
          {tier.price && (
            <div className="mt-4 flex flex-col">
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-display text-5xl leading-none tracking-tight sm:text-[54px] ${
                    isFeatured ? "text-[#F0CA63]" : "text-[#57094C]"
                  }`}
                >
                  {tier.price}
                </span>
                {tier.pricePeriod && (
                  <span
                    className={`text-sm font-semibold ${
                      isFeatured ? "text-white/80" : "text-[#57094C]/70"
                    }`}
                  >
                    {tier.pricePeriod}
                  </span>
                )}
              </div>
              {tier.priceNote && (
                <span
                  className={`mt-1 text-[11px] font-medium tracking-wide ${
                    isFeatured ? "text-white/70" : "text-[#2A0825]/60"
                  }`}
                >
                  {tier.priceNote}
                </span>
              )}
            </div>
          )}

          {tier.targetAudience && (
            <p
              className={`mt-4 text-sm leading-relaxed ${
                isFeatured ? "text-white/85" : "text-[#2A0825]/80"
              }`}
            >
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
          <span>{ctaText}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </a>
      </article>
    </div>
  );
}

function HorizontalRemotePlanCard({ tier }: { tier: PlanTier }) {
  const whatsappUrl = buildPlanWhatsAppUrl(tier.whatsappPlanName);
  const ctaText = tier.ctaLabel ?? PLANS_SECTION_CONTENT.ctaLabel;

  return (
    <div data-plan-card>
      <article
        data-cursor="active"
        className="relative overflow-hidden rounded-3xl border-2 border-[#F0CA63] bg-[#57094C] p-6 text-white shadow-[0_24px_60px_rgba(87,9,76,0.24)] transition-[transform,box-shadow] duration-300 ease-out sm:p-10 md:hover:-translate-y-[6px] md:hover:shadow-[0_32px_72px_rgba(87,9,76,0.32)] lg:p-12"
      >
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

            {/* Indicador de cotización personalizada */}
            <div className="mt-4 inline-flex flex-col rounded-2xl border border-[#F0CA63]/35 bg-[#160213]/35 px-4 py-2.5">
              <span className="font-display text-2xl leading-tight tracking-wide text-[#F0CA63] uppercase">
                {PLANS_SECTION_CONTENT.customQuoteLabel}
              </span>
              {tier.priceNote && (
                <span className="mt-0.5 text-[11px] text-white/75">
                  {tier.priceNote}
                </span>
              )}
            </div>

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
              <span>{ctaText}</span>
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
  const transparencyRef = useRef<HTMLDivElement | null>(null);

  const { scrollTo } = useLenisContext();
  const uid = useId().replace(/:/g, "");

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // Entrada escalonada independiente por cada bloque de categoría
      const blocks = gsap.utils.toArray<HTMLElement>(
        "[data-plan-group]",
        section
      );

      blocks.forEach((block) => {
        const heading = block.querySelector<HTMLElement>("[data-group-head]");
        const cards = gsap.utils.toArray<HTMLElement>("[data-plan-card]", block);

        if (heading) {
          gsap.fromTo(
            heading,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: block,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: block,
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });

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

          {/* ================= PÍLDORAS DE SALTO RÁPIDO (SIN OCULTAR PLANES) ================= */}
          <nav
            aria-label="Atajos rápidos a categorías de planes"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {CATEGORY_ORDER.map((key) => {
              const group = SERVICE_PLANS[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => scrollTo(`#${group.anchorId}`, -32)}
                  data-cursor="active"
                  className="group/jump inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#57094C]/20 bg-[#EFE0ED] px-4 py-2 text-xs font-bold tracking-[0.1em] text-[#57094C] uppercase transition-all duration-200 hover:border-[#57094C] hover:bg-[#57094C] hover:text-white sm:px-5"
                >
                  <span>{group.shortLabel}</span>
                  <span className="rounded-full bg-[#57094C]/12 px-2 py-0.5 text-[10px] font-bold text-[#57094C] transition-colors group-hover/jump:bg-[#F0CA63] group-hover/jump:text-[#57094C]">
                    {group.tiers.length}
                  </span>
                  <ArrowDownRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover/jump:translate-x-0.5 group-hover/jump:translate-y-0.5 group-hover/jump:opacity-100" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* ================= LOS 3 BLOQUES COMPLETOS SIEMPRE VISIBLES ================= */}
        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
          {CATEGORY_ORDER.map((key, idx) => {
            const group = SERVICE_PLANS[key];
            return (
              <div
                key={group.key}
                id={group.anchorId}
                data-plan-group
                className={`scroll-mt-10 ${
                  idx > 0 ? "border-t border-[#57094C]/15 pt-16 sm:pt-20" : ""
                }`}
              >
                {/* Cabecera de bloque */}
                <div
                  data-group-head
                  className="mx-auto max-w-3xl text-center"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#57094C] px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-white uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F0CA63]" />
                    {group.badgeTag}
                  </span>

                  <h3 className="font-display mt-3.5 text-3xl leading-tight tracking-tight text-[#57094C] uppercase sm:text-4xl lg:text-5xl">
                    {group.label}
                  </h3>

                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#2A0825]/80 sm:text-[15px]">
                    {group.description}
                  </p>
                </div>

                {/* Tarjetas del bloque */}
                <div
                  className={`mt-10 grid grid-cols-1 gap-7 pt-3 lg:gap-7 ${group.gridClass}`}
                >
                  {group.tiers.map((tier) =>
                    tier.layout === "horizontal" ? (
                      <HorizontalRemotePlanCard key={tier.id} tier={tier} />
                    ) : (
                      <VerticalPlanCard key={tier.id} tier={tier} />
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= CINTILLO EDITORIAL DE TRANSPARENCIA ================= */}
        <div
          ref={transparencyRef}
          className="mt-16 rounded-2xl border border-[#57094C]/15 bg-[#EFE0ED] p-6 sm:mt-20 md:p-8"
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
