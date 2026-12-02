"use client";

import React, { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenisContext } from "@/components/providers/LenisProvider";

const NAV_LINKS = [
  { label: "Esencia", target: "#quien-soy" },
  { label: "Trabajo", target: "#trabajos" },
  { label: "Trayectoria", target: "#trayectoria" },
  { label: "Planes", target: "#planes" },
];

export function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const { isPreloaderDone, scrollTo } = useLenisContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
    () => {
      if (!isPreloaderDone || !navRef.current) return;

      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" }
      );
    },
    { scope: navRef, dependencies: [isPreloaderDone] }
  );

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    scrollTo(target, -20);
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 right-0 left-0 z-40 px-4 py-4 opacity-0 sm:px-8 sm:py-5"
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#57094C]/12 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6"
      >
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="flex items-center gap-2.5 text-left"
          data-cursor="pointer"
        >
          <span className="font-script text-2xl leading-none text-[#57094C] sm:text-[28px]">
            Fiorella Giannotto
          </span>
          <span className="hidden rounded-full bg-[#F0CA63] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#57094C] uppercase sm:inline-block">
            CM
          </span>
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.target}>
              <button
                type="button"
                onClick={() => handleNavClick(link.target)}
                className="text-xs font-semibold tracking-[0.2em] text-[#57094C]/80 uppercase transition-colors hover:text-[#57094C]"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick("#contacto")}
            data-cursor="dark-cta"
            data-cursor-text="HABLEMOS"
            className="hidden rounded-full bg-[#57094C] px-5 py-2 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
          >
            Hablemos
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#57094C]/15 text-[#57094C] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-[#57094C]/12 bg-white/95 p-5 shadow-xl backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.target}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.target)}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold tracking-[0.18em] text-[#57094C] uppercase transition-colors hover:bg-[#FAF7FA]"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => handleNavClick("#contacto")}
                className="w-full rounded-full bg-[#57094C] py-3 text-center text-xs font-semibold tracking-[0.2em] text-[#F0CA63] uppercase"
              >
                Hablemos
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
