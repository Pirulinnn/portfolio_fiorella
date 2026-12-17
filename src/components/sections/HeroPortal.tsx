"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  HERO_CONTENT,
  HERO_PHONE_SCREEN,
  HERO_PORTRAIT_SIZE,
  HERO_PORTRAIT_URL,
} from "@/data/content";
import { AnimatedBrandLogo } from "@/components/brand/AnimatedBrandLogo";
import { useLenisContext } from "@/components/providers/LenisProvider";

function parsePercent(value: string): number {
  const num = parseFloat(value);
  return Number.isFinite(num) ? num : 50;
}

function parseDegrees(value: string): number {
  const num = parseFloat(value);
  return Number.isFinite(num) ? num : 0;
}

export function HeroPortal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLineTopRef = useRef<HTMLSpanElement | null>(null);
  const bgLineBottomRef = useRef<HTMLSpanElement | null>(null);
  const subjectRef = useRef<HTMLDivElement | null>(null);
  const phoneScreenRef = useRef<HTMLDivElement | null>(null);
  const floatingLogoWrapRef = useRef<HTMLDivElement | null>(null);
  const floatingLogoInnerRef = useRef<HTMLDivElement | null>(null);
  const editorialScrimRef = useRef<HTMLDivElement | null>(null);
  const editorialLayerRef = useRef<HTMLDivElement | null>(null);
  const transitionSealRef = useRef<HTMLDivElement | null>(null);

  const { isPreloaderDone } = useLenisContext();
  const [imgFailed, setImgFailed] = useState(false);

  const quoteWords = useMemo(() => HERO_CONTENT.quote.split(" "), []);

  // Centro calculado y ángulo exacto de HERO_PHONE_SCREEN
  const screenCenter = useMemo(() => {
    const cx =
      parsePercent(HERO_PHONE_SCREEN.left) +
      parsePercent(HERO_PHONE_SCREEN.width) / 2;
    const cy =
      parsePercent(HERO_PHONE_SCREEN.top) +
      parsePercent(HERO_PHONE_SCREEN.height) / 2;
    const rotateDeg = parseDegrees(HERO_PHONE_SCREEN.rotate);
    return {
      cx,
      cy,
      rotateDeg,
      counterRotate: -rotateDeg,
      origin: `${cx.toFixed(2)}% ${cy.toFixed(2)}%`,
    };
  }, []);

  const showPhoto = Boolean(HERO_PORTRAIT_URL) && !imgFailed;

  // Entrada progresiva palabra por palabra al finalizar el Preloader
  useGSAP(
    () => {
      if (!editorialLayerRef.current) return;

      const words = gsap.utils.toArray<HTMLElement>(
        "[data-hero-word]",
        editorialLayerRef.current
      );
      const signature = editorialLayerRef.current.querySelector(
        "[data-hero-signature]"
      );
      const hint = editorialLayerRef.current.querySelector("[data-hero-hint]");

      if (!isPreloaderDone) {
        gsap.set(words, { yPercent: 110, opacity: 0 });
        if (signature) gsap.set(signature, { y: 24, opacity: 0 });
        if (hint) gsap.set(hint, { y: 16, opacity: 0 });
        return;
      }

      const introTl = gsap.timeline();
      if (signature) {
        introTl.to(signature, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
        });
      }
      introTl.to(
        words,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.032,
          ease: "power3.out",
        },
        "-=0.45"
      );
      if (hint) {
        introTl.to(
          hint,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }
    },
    { scope: sectionRef, dependencies: [isPreloaderDone] }
  );

  // Coreografía de Scroll (Pin + Scrub) con capa vectorial desacoplada de alta nitidez
  useGSAP(
    () => {
      const section = sectionRef.current;
      const subject = subjectRef.current;
      const phoneScreen = phoneScreenRef.current;
      const floatingLogo = floatingLogoWrapRef.current;
      const floatingLogoInner = floatingLogoInnerRef.current;
      if (!section || !subject || !phoneScreen || !floatingLogo || !floatingLogoInner) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          // El SVG se renderiza a ancho nativo grande (1600px desktop / 900px móvil)
          // y se reduce con scale inicial (~0.04) para crecer hacia ~1.0 sin estirar
          // jamás una textura pequeña.
          const baseLogoWidth = isDesktop ? 1600 : 900;

          // Métricas invariantes a transformaciones CSS (offset*/client*) para que
          // cualquier ScrollTrigger.refresh() calcule coordenadas exactas incluso en zoom.
          const computeMetrics = () => {
            const sectionW = section.clientWidth || window.innerWidth;
            const sectionH = section.clientHeight || window.innerHeight;
            const subjW = subject.offsetWidth;
            const subjH = subject.offsetHeight;
            const subjLeft = subject.offsetLeft;
            const subjTop = subject.offsetTop;

            const startX = subjLeft + (subjW * screenCenter.cx) / 100;
            const startY = subjTop + (subjH * screenCenter.cy) / 100;

            const screenW = Math.max(
              24,
              (subjW * parsePercent(HERO_PHONE_SCREEN.width)) / 100
            );
            const screenH = Math.max(
              40,
              (subjH * parsePercent(HERO_PHONE_SCREEN.height)) / 100
            );

            const endX = sectionW / 2;
            const endY = sectionH / 2;

            const scaleX = sectionW / screenW;
            const scaleY = sectionH / screenH;
            const targetScale = Math.max(10, Math.max(scaleX, scaleY) * 1.45);

            const logoStartScale = (screenW * 0.86) / baseLogoWidth;
            const logoEndScale = (screenW * 0.86 * targetScale) / baseLogoWidth;

            return {
              startX,
              startY,
              endX,
              endY,
              dx: endX - startX,
              dy: endY - startY,
              targetScale,
              logoStartScale,
              logoEndScale,
            };
          };

          // Ubica el monograma exactamente sobre la pantalla del smartphone antes del
          // primer frame y antes de cada recalibración de ScrollTrigger (evita que
          // aparezca en la esquina superior izquierda al cerrarse el Preloader).
          const syncLogoStart = () => {
            const m = computeMetrics();
            gsap.set(floatingLogo, {
              width: baseLogoWidth,
              xPercent: -50,
              yPercent: -50,
              transformOrigin: "50% 50%",
              x: m.startX,
              y: m.startY,
              scale: m.logoStartScale,
              rotation: screenCenter.rotateDeg,
              autoAlpha: 1,
            });
          };

          gsap.set(floatingLogoInner, { opacity: 1, scale: 1 });
          gsap.set(subject, {
            transformOrigin: screenCenter.origin,
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
          });
          gsap.set(editorialScrimRef.current, { opacity: 1 });
          gsap.set(transitionSealRef.current, { opacity: 0 });
          syncLogoStart();

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: isDesktop ? "+=150%" : "+=115%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: () => {
                syncLogoStart();
              },
              onRefresh: (self) => {
                if (self.progress === 0) {
                  syncLogoStart();
                }
              },
            },
          });

          // 1. 0% -> 28%: COMMUNITY/MANAGER y textos inferiores se desvanecen; el degradado
          //    inferior se desvanece en su sitio (y = 0) sin despegarse del borde inferior.
          tl.to(
            bgLineTopRef.current,
            {
              xPercent: -8,
              y: -22,
              opacity: 0,
              ease: "power2.inOut",
              duration: 0.26,
            },
            0
          )
            .to(
              bgLineBottomRef.current,
              {
                xPercent: 8,
                y: -14,
                opacity: 0,
                ease: "power2.inOut",
                duration: 0.26,
              },
              0
            )
            .to(
              editorialLayerRef.current,
              {
                y: -24,
                opacity: 0,
                ease: "power2.in",
                duration: 0.24,
              },
              0
            )
            .to(
              editorialScrimRef.current,
              {
                opacity: 0,
                ease: "power2.in",
                duration: 0.28,
              },
              0
            );

          // 2. 4% -> 90%: Zoom inmediato y continuo de Capa 3 (Foto + pantalla #160213)
          tl.to(
            subject,
            {
              x: () => computeMetrics().dx,
              y: () => computeMetrics().dy,
              scale: () => computeMetrics().targetScale,
              rotate: screenCenter.counterRotate,
              ease: "power2.inOut",
              duration: 0.86,
            },
            0.04
          );

          // 2B. Capa vectorial independiente sincronizada 1:1 desde su estado inicial fijado
          tl.to(
            floatingLogo,
            {
              x: () => computeMetrics().endX,
              y: () => computeMetrics().endY,
              scale: () => computeMetrics().logoEndScale,
              rotation: 0,
              ease: "power2.inOut",
              duration: 0.86,
            },
            0.04
          );

          // 3. Al atravesar el logotipo, se disuelve limpiamente en #160213 hacia Sección 2
          tl.to(
            floatingLogoInner,
            {
              opacity: 0,
              scale: 1.08,
              ease: "power2.in",
              duration: 0.16,
            },
            0.78
          ).to(
            transitionSealRef.current,
            {
              opacity: 1,
              ease: "power1.in",
              duration: 0.14,
            },
            0.84
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [screenCenter] }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex h-[100dvh] min-h-[100svh] w-full items-end justify-center overflow-hidden bg-white"
    >
      {/* Capa 1 — Fondo Atmosférico (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to top, rgba(87, 9, 76, 0.35) 0%, rgba(87, 9, 76, 0.08) 45%, #FFFFFF 80%)",
        }}
      />

      {/* Capa 2 — Tipografía de Fondo gigante detrás de Fiorella (z-10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[3%] z-10 flex flex-col items-center overflow-hidden px-2 select-none sm:top-[2%]"
      >
        <span
          ref={bgLineTopRef}
          className="font-display block w-full text-center text-[clamp(3.2rem,16.5vw,14rem)] leading-[0.83] tracking-[-0.02em] text-[#57094C] uppercase will-change-transform"
        >
          {HERO_CONTENT.backgroundLines[0]}
        </span>
        <span
          ref={bgLineBottomRef}
          className="font-display block w-full text-center text-[clamp(3.4rem,17.5vw,15rem)] leading-[0.83] tracking-[-0.02em] text-[#57094C] uppercase will-change-transform"
        >
          {HERO_CONTENT.backgroundLines[1]}
        </span>
      </div>

      {/* Capa 3 — Sujeto Central + Base de Pantalla Oscura (z-20) */}
      <div
        ref={subjectRef}
        className="relative z-20 mx-auto shrink-0 will-change-transform"
        style={{
          aspectRatio: `${HERO_PORTRAIT_SIZE.width} / ${HERO_PORTRAIT_SIZE.height}`,
          width: `min(94vw, calc(84svh * ${HERO_PORTRAIT_SIZE.width} / ${HERO_PORTRAIT_SIZE.height}), 690px)`,
        }}
      >
        {showPhoto && HERO_PORTRAIT_URL ? (
          <Image
            src={HERO_PORTRAIT_URL}
            alt="Fiorella Giannotto sosteniendo un smartphone con su marca personal"
            width={HERO_PORTRAIT_SIZE.width}
            height={HERO_PORTRAIT_SIZE.height}
            priority
            onError={() => setImgFailed(true)}
            className="pointer-events-none h-full w-full object-contain object-bottom select-none"
          />
        ) : (
          <div
            aria-label="Placeholder retrato de Fiorella Giannotto"
            className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden rounded-t-[44px] border border-[#57094C]/15 bg-gradient-to-b from-[#F5EAF3]/75 via-[#F5EAF3]/45 to-[#57094C]/25"
          >
            <div className="mb-[26%] flex flex-col items-center text-center opacity-75">
              <div className="h-24 w-24 rounded-full bg-[#57094C]/20" />
              <div className="mt-4 h-44 w-56 rounded-t-[72px] bg-[#57094C]/18" />
              <span className="mt-3 rounded-full bg-[#57094C] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#F0CA63] uppercase">
                Foto Hero Pendiente
              </span>
            </div>
          </div>
        )}

        {/* Base sólida oscura de la pantalla del smartphone (calibrada en content.ts) */}
        <div
          ref={phoneScreenRef}
          data-cursor="reel"
          data-cursor-text="EXPLORAR"
          className="absolute overflow-hidden bg-[#160213] ring-1 ring-[#57094C]/80"
          style={{
            top: HERO_PHONE_SCREEN.top,
            left: HERO_PHONE_SCREEN.left,
            width: HERO_PHONE_SCREEN.width,
            height: HERO_PHONE_SCREEN.height,
            transform: `rotate(${HERO_PHONE_SCREEN.rotate})`,
            borderRadius: HERO_PHONE_SCREEN.radius,
          }}
        >
          {/* Notch superior discreto */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[3.5%] left-1/2 h-[3.5%] w-[42%] -translate-x-1/2 rounded-full bg-[#090108]"
          />
        </div>
      </div>

      {/* Capa 3B — Monograma FG Vectorial Independiente a Resolución Nativa Alta (z-[25]) */}
      <div
        ref={floatingLogoWrapRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 z-[25] opacity-0 will-change-transform"
      >
        <div
          ref={floatingLogoInnerRef}
          className="flex w-full items-center justify-center will-change-transform"
        >
          <AnimatedBrandLogo mode="static" className="w-full" />
        </div>
      </div>

      {/* Capa 4A — Degradado inferior anclado al borde (se desvanece sin subir ni dejar franja clara) */}
      <div
        ref={editorialScrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[28] h-[44%] sm:h-[40%]"
        style={{
          background:
            "linear-gradient(to top, rgba(22, 2, 19, 0.84) 0%, rgba(87, 9, 76, 0.48) 55%, rgba(87, 9, 76, 0) 100%)",
        }}
      />

      {/* Capa 4B — Tipografía Editorial Progresiva (z-30) */}
      <div
        ref={editorialLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center px-4 pt-8 pb-5 text-center sm:px-8 sm:pt-12 sm:pb-10"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <h1
            data-hero-signature
            className="font-script text-[clamp(2.35rem,10vw,4.5rem)] leading-none text-[#F0CA63] drop-shadow-[0_4px_18px_rgba(22,2,19,0.75)]"
          >
            {HERO_CONTENT.signature}
          </h1>

          <p className="mt-2.5 max-w-2xl text-[13px] leading-snug font-medium text-white drop-shadow-[0_2px_10px_rgba(22,2,19,0.7)] sm:mt-4 sm:text-base sm:leading-relaxed lg:text-lg">
            {quoteWords.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.3em] inline-block overflow-hidden align-bottom"
              >
                <span
                  data-hero-word
                  className="inline-block will-change-transform"
                >
                  {word}
                </span>
              </span>
            ))}
          </p>

          <div
            data-hero-hint
            className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#F0CA63]/45 bg-[#160213]/65 px-4 py-1.5 backdrop-blur-xs sm:mt-5"
          >
            <span className="text-[10px] font-bold tracking-[0.24em] text-[#F0CA63] uppercase">
              {HERO_CONTENT.scrollHint}
            </span>
            <ArrowDownRight className="h-3.5 w-3.5 text-[#F0CA63]" />
          </div>
        </div>
      </div>

      {/* Sello final de transición continua hacia el fondo #160213 de Sección 2 */}
      <div
        ref={transitionSealRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#160213]"
      />
    </section>
  );
}
