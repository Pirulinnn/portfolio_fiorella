"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenisContext } from "@/components/providers/LenisProvider";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { CONTACT_INFO } from "@/data/content";

interface MenuNavItem {
  num: string;
  label: string;
  scriptAccent: string;
  target: string | number;
  offset?: number;
}

const MENU_ITEMS: MenuNavItem[] = [
  {
    num: "01",
    label: "Inicio",
    scriptAccent: "Portafolio",
    target: 0,
    offset: 0,
  },
  {
    num: "02",
    label: "Sobre Mí",
    scriptAccent: "Identidad",
    target: "#sobre-mi",
    offset: 0,
  },
  {
    num: "03",
    label: "Videos Realizados",
    scriptAccent: "Reels 9:16",
    target: "#videos",
    offset: 0,
  },
  {
    num: "04",
    label: "Formación & Web",
    scriptAccent: "Trayectoria",
    target: "#formacion",
    offset: 0,
  },
  {
    num: "05",
    label: "Planes",
    scriptAccent: "Estratégicos",
    target: "#planes",
    offset: 0,
  },
  {
    num: "06",
    label: "Contacto",
    scriptAccent: "Hablemos",
    target: "#contacto",
    offset: 0,
  },
];

export function FullscreenMenu() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerWrapRef = useRef<HTMLDivElement | null>(null);
  const topLineRef = useRef<HTMLSpanElement | null>(null);
  const bottomLineRef = useRef<HTMLSpanElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedRef = useRef(false);
  const pendingScrollRef = useRef<{
    target: string | number;
    offset: number;
  } | null>(null);

  const { isPreloaderDone, stopLenis, startLenis, scrollTo } = useLenisContext();
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Restaurar scroll global si el menú se desmontara abierto
  useEffect(() => {
    return () => {
      if (isOpenRef.current) startLenis();
    };
  }, [startLenis]);

  // Aparición del botón disparador al finalizar el Preloader
  useGSAP(
    () => {
      if (!isPreloaderDone || !triggerWrapRef.current) return;

      gsap.fromTo(
        triggerWrapRef.current,
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.6)" }
      );
    },
    { scope: rootRef, dependencies: [isPreloaderDone] }
  );

  // Estado inicial del overlay y morphing + cortina al abrir/cerrar
  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const topLine = topLineRef.current;
      const bottomLine = bottomLineRef.current;
      if (!overlay || !topLine || !bottomLine) return;

      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        gsap.set(overlay, {
          clipPath: "inset(0% 0% 100% 0%)",
          autoAlpha: 0,
        });
        gsap.set(topLine, { y: -4, rotate: 0 });
        gsap.set(bottomLine, { y: 4, rotate: 0 });
        return;
      }

      tlRef.current?.kill();

      if (isOpen) {
        stopLenis();

        const tl = gsap.timeline();
        tlRef.current = tl;

        tl.set(overlay, { autoAlpha: 1 })
          // Morphing de 2 líneas a X
          .to(
            topLine,
            {
              y: 0,
              rotate: 45,
              duration: 0.42,
              ease: "power3.inOut",
            },
            0
          )
          .to(
            bottomLine,
            {
              y: 0,
              rotate: -45,
              duration: 0.42,
              ease: "power3.inOut",
            },
            0
          )
          // Cortina full-screen con clipPath + expo.inOut
          .to(
            overlay,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.85,
              ease: "expo.inOut",
            },
            0
          )
          // Entrada enmascarada en cascada de los enlaces
          .fromTo(
            "[data-menu-link-inner]",
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.065,
              ease: "power4.out",
            },
            "-=0.4"
          )
          // Entrada de cabecera y pie discreto
          .fromTo(
            "[data-menu-meta]",
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.45"
          );
      } else {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(overlay, { autoAlpha: 0 });
            startLenis();

            const pending = pendingScrollRef.current;
            pendingScrollRef.current = null;
            if (pending) {
              requestAnimationFrame(() => {
                scrollTo(pending.target, pending.offset);
              });
            }
          },
        });
        tlRef.current = tl;

        tl.to("[data-menu-link-inner]", {
          yPercent: -105,
          opacity: 0,
          duration: 0.3,
          stagger: 0.025,
          ease: "power2.in",
        })
          .to(
            "[data-menu-meta]",
            {
              y: 10,
              opacity: 0,
              duration: 0.22,
              ease: "power2.in",
            },
            0
          )
          .to(
            topLine,
            {
              y: -4,
              rotate: 0,
              duration: 0.4,
              ease: "power3.inOut",
            },
            0.08
          )
          .to(
            bottomLine,
            {
              y: 4,
              rotate: 0,
              duration: 0.4,
              ease: "power3.inOut",
            },
            0.08
          )
          .to(
            overlay,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.72,
              ease: "expo.inOut",
            },
            0.12
          );
      }
    },
    { scope: rootRef, dependencies: [isOpen] }
  );

  // Cerrar con tecla Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        pendingScrollRef.current = null;
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleNavigate = useCallback(
    (target: string | number, offset = 0) => {
      pendingScrollRef.current = { target, offset };
      setIsOpen(false);
    },
    []
  );

  return (
    <div ref={rootRef}>
      {/* Botón Disparador Único (Desktop y Mobile) */}
      <div
        ref={triggerWrapRef}
        className="fixed top-6 right-6 z-50 opacity-0"
      >
        <MagneticElement strength={0.32}>
          <button
            type="button"
            onClick={() => {
              if (isOpen) pendingScrollRef.current = null;
              setIsOpen((prev) => !prev);
            }}
            aria-expanded={isOpen}
            aria-controls="fullscreen-navigation-overlay"
            aria-label={
              isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
            }
            data-cursor="magnetic"
            className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#F0CA63]/65 bg-[#57094C] shadow-[0_14px_34px_rgba(22,2,19,0.28)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0CA63]"
          >
            <span className="relative flex h-5 w-6 items-center justify-center">
              <span
                ref={topLineRef}
                className="absolute h-[2px] w-6 rounded-full bg-[#F0CA63] will-change-transform"
              />
              <span
                ref={bottomLineRef}
                className="absolute h-[2px] w-6 rounded-full bg-[#F0CA63] will-change-transform"
              />
            </span>
          </button>
        </MagneticElement>
      </div>

      {/* Overlay Full-Screen (#160213) sin barras de desplazamiento visibles */}
      <div
        id="fullscreen-navigation-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!isOpen}
        data-lenis-prevent
        className={`no-scrollbar fixed inset-0 z-40 flex h-dvh flex-col justify-between overflow-x-hidden overflow-y-auto overscroll-contain bg-[#160213] px-5 pt-20 pb-7 text-white sm:px-12 sm:pt-24 sm:pb-10 lg:px-20 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Resplandor ambiental sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[440px] w-[440px] rounded-full bg-[#57094C]/55 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-[360px] w-[360px] rounded-full bg-[#57094C]/35 blur-[120px]"
        />

        {/* Cabecera del overlay con logotipo oficial */}
        <div
          data-menu-meta
          className="relative z-10 flex items-center border-b border-white/10 pb-4"
        >
          <button
            type="button"
            onClick={() => handleNavigate(0, 0)}
            aria-label="Ir al inicio"
            data-cursor="pointer"
            className="inline-flex items-center rounded-2xl border border-[#F0CA63]/65 bg-gradient-to-br from-white via-[#FAF7FA] to-[#F5EAF3] px-4 py-2 shadow-[0_12px_32px_rgba(240,202,99,0.2)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <Image
              src="/brand/logo-fiorella.png"
              alt="Fiorella Giannotto - Community Manager"
              width={960}
              height={260}
              priority
              className="h-auto w-[145px] sm:w-[175px]"
            />
          </button>
        </div>

        {/* Opciones alineadas a la derecha con tipografía editorial con personalidad */}
        <nav
          aria-label="Navegación principal"
          className="relative z-10 my-auto flex w-full justify-end py-4"
        >
          <ul className="group/menu-list flex w-full flex-col items-end gap-1.5 sm:gap-2.5">
            {MENU_ITEMS.map((item) => (
              <li
                key={item.num}
                className="overflow-hidden transition-opacity duration-300 md:group-hover/menu-list:[&:not(:hover)]:opacity-35"
              >
                <button
                  type="button"
                  data-menu-link-inner
                  onClick={() => handleNavigate(item.target, item.offset ?? 0)}
                  data-cursor="pointer"
                  className="group/item flex min-h-[48px] items-baseline justify-end gap-3 py-1 text-right text-white transition-colors duration-300 hover:text-[#F0CA63] focus-visible:text-[#F0CA63] sm:gap-5"
                >
                  <span className="font-script hidden translate-x-2 text-2xl text-[#F0CA63] opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 md:inline-block lg:text-4xl">
                    {item.scriptAccent}
                  </span>
                  <span className="font-[family-name:var(--font-menu-serif)] text-[clamp(1.8rem,7.4vw,4.1rem)] leading-[1.04] font-semibold tracking-tight transition-all duration-300 group-hover/item:italic">
                    {item.label}
                  </span>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#F0CA63]/75 transition-colors group-hover/item:text-[#F0CA63]">
                    {item.num}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Pie discreto con enlaces sociales directos */}
        <div
          data-menu-meta
          className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-[11px] tracking-[0.16em] text-white/55 uppercase"
        >
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <li>
              <a
                href={CONTACT_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="inline-flex min-h-[44px] items-center font-semibold text-[#F0CA63] transition-opacity hover:opacity-80"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                data-cursor="pointer"
                className="inline-flex min-h-[44px] items-center font-semibold text-[#F0CA63] transition-opacity hover:opacity-80"
              >
                Correo
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.instagramUrl.trim() || "#contacto"}
                target={
                  CONTACT_INFO.instagramUrl.trim() &&
                  CONTACT_INFO.instagramUrl.trim() !== "#"
                    ? "_blank"
                    : undefined
                }
                rel={
                  CONTACT_INFO.instagramUrl.trim() &&
                  CONTACT_INFO.instagramUrl.trim() !== "#"
                    ? "noopener noreferrer"
                    : undefined
                }
                data-cursor="pointer"
                className="inline-flex min-h-[44px] items-center font-semibold text-[#F0CA63] transition-opacity hover:opacity-80"
              >
                Instagram
              </a>
            </li>
          </ul>
          <span className="hidden sm:inline">ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
}
