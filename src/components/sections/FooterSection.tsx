"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AnimatedBrandLogo } from "@/components/brand/AnimatedBrandLogo";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { FOOTER_SOCIALS } from "@/data/placeholders";

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;
      if (!footer) return;

      gsap.from("[data-footer-reveal]", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      id="contacto"
      className="relative overflow-hidden bg-[#160213] pt-24 pb-12 text-white sm:pt-32"
    >
      {/* Resplandor sutil superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-[#57094C]/45 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <span
            data-footer-reveal
            className="font-script text-4xl text-[#F0CA63] sm:text-5xl"
          >
            Próximo Proyecto
          </span>

          <h2
            data-footer-reveal
            className="font-display mt-2 max-w-4xl text-5xl leading-[0.9] tracking-tight text-white uppercase sm:text-7xl lg:text-8xl"
          >
            ELEVEMOS TU PRESENCIA DIGITAL
          </h2>

          {/* CTA Magnético */}
          <div data-footer-reveal className="mt-10">
            <MagneticElement strength={0.35}>
              <a
                href="mailto:contacto@fiorellagiannotto.demo"
                data-cursor="dark-cta"
                data-cursor-text="HABLEMOS"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F0CA63] px-9 py-4 text-sm font-bold tracking-[0.22em] text-[#57094C] uppercase shadow-[0_18px_45px_rgba(240,202,99,0.28)] transition-transform duration-300 hover:scale-[1.04]"
              >
                <span>Hablemos</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticElement>
          </div>

          {/* Sello de cierre animado por trazos */}
          <div className="mt-16 flex flex-col items-center sm:mt-20">
            <AnimatedBrandLogo
              mode="footer"
              className="w-[220px] sm:w-[280px]"
            />
          </div>
        </div>

        {/* Barra inferior social y metadata */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/12 pt-8 text-xs text-white/65 sm:flex-row">
          <p className="tracking-wider uppercase">
            Fiorella Giannotto — Prototipo Interactivo de Portafolio
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-1.5 font-semibold tracking-[0.14em] text-[#F0CA63] uppercase transition-opacity hover:opacity-80"
                >
                  <span>{social.label}</span>
                  <span className="text-white/50">({social.handle})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
