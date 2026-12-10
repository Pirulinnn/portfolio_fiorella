"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  ABOUT_CONTENT,
  ABOUT_PORTRAIT_SIZE,
  ABOUT_PORTRAIT_URL,
} from "@/data/content";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);
  const portraitMediaRef = useRef<HTMLDivElement | null>(null);
  const bioBlockRef = useRef<HTMLDivElement | null>(null);
  const processListRef = useRef<HTMLDivElement | null>(null);

  const [imgFailed, setImgFailed] = useState(false);

  const showPhoto = Boolean(ABOUT_PORTRAIT_URL) && !imgFailed;

  // Tokenizar el manifiesto palabra por palabra preservando los acentos caligráficos
  const manifestoTokens = useMemo(() => {
    const tokens: { word: string; accent: boolean; key: string }[] = [];
    ABOUT_CONTENT.manifestoSegments.forEach((segment, segIdx) => {
      segment.text.split(" ").forEach((word, wordIdx) => {
        tokens.push({
          word,
          accent: Boolean(segment.accent),
          key: `${segIdx}-${wordIdx}-${word}`,
        });
      });
    });
    return tokens;
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // 1. Etiqueta superior "SOBRE MÍ"
      gsap.fromTo(
        "[data-about-eyebrow]",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        }
      );

      // 2. Manifiesto tipográfico iluminado progresivamente con scroll (scrub: 0.6)
      const words = gsap.utils.toArray<HTMLElement>(
        "[data-manifesto-word]",
        section
      );
      if (words.length > 0 && manifestoRef.current) {
        gsap.set(words, { opacity: 0.2 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: "top 85%",
            end: "bottom 42%",
            scrub: 0.6,
          },
        });
      }

      // 3. Apertura por máscara clipPath del retrato + retroceso suave de escala (1.12 -> 1)
      if (portraitFrameRef.current) {
        gsap.fromTo(
          portraitFrameRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: portraitFrameRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (portraitMediaRef.current && portraitFrameRef.current) {
        gsap.fromTo(
          portraitMediaRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: portraitFrameRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      // 4. Cascada de párrafos biográficos a la derecha
      if (bioBlockRef.current) {
        gsap.fromTo(
          "[data-about-bio]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: bioBlockRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }

      // 5. Tira editorial del proceso: líneas divisorias scaleX 0 -> 1 e ítems en cascada
      // (Se anima el contenido interno para no entrar en conflicto con el hover opacity-35 de la fila)
      if (processListRef.current) {
        const lines = gsap.utils.toArray<HTMLElement>(
          "[data-process-line]",
          processListRef.current
        );
        lines.forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.85,
              ease: "power3.inOut",
              clearProps: "transform",
              scrollTrigger: {
                trigger: line,
                start: "top 96%",
                once: true,
              },
            }
          );
        });

        const contents = gsap.utils.toArray<HTMLElement>(
          "[data-process-content]",
          processListRef.current
        );
        contents.forEach((rowContent) => {
          gsap.fromTo(
            rowContent,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: rowContent,
                start: "top 94%",
                once: true,
              },
            }
          );
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="sobre-mi"
      className="relative overflow-hidden bg-[#160213] py-24 text-white sm:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Encabezado editorial limpio (sin numeración) */}
        <div data-about-eyebrow className="mb-8 sm:mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] text-[#F0CA63] uppercase">
            {ABOUT_CONTENT.eyebrow}
          </span>
        </div>

        {/* Bloque de Manifiesto Tipográfico Iluminado (Scroll Scrub) */}
        <p
          ref={manifestoRef}
          className="font-[family-name:var(--font-menu-serif)] max-w-5xl text-[clamp(1.65rem,6.6vw,3rem)] leading-[1.36] font-medium text-white md:leading-[1.2]"
        >
          {manifestoTokens.map((token) => (
            <span
              key={token.key}
              data-manifesto-word
              className={`mr-[0.26em] inline-block will-change-[opacity] ${
                token.accent
                  ? "font-script text-[1.24em] leading-[0.9] font-normal text-[#F0CA63]"
                  : "text-white"
              }`}
            >
              {token.word}
            </span>
          ))}
        </p>

        {/* Composición Asimétrica (Grid 12 columnas en desktop, apilado en móvil) */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 md:mt-24 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Columnas 1 a 5: Retrato vertical editorial con resplandor sutil #57094C */}
          <div className="relative md:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full opacity-25 blur-[95px]"
              style={{
                background:
                  "radial-gradient(circle, #57094C 0%, rgba(87, 9, 76, 0) 70%)",
              }}
            />

            <div
              ref={portraitFrameRef}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#57094C]/55 bg-[#1F051B] will-change-[clip-path]"
            >
              <div
                ref={portraitMediaRef}
                className="relative h-full w-full will-change-transform"
              >
                {showPhoto && ABOUT_PORTRAIT_URL ? (
                  <>
                    {/* Iluminación de estudio sutil detrás del recorte PNG */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 35%, rgba(87, 9, 76, 0.55) 0%, rgba(31, 5, 27, 0.92) 62%, #160213 100%)",
                      }}
                    />
                    <Image
                      src={ABOUT_PORTRAIT_URL}
                      alt="Retrato editorial de Fiorella Giannotto"
                      width={ABOUT_PORTRAIT_SIZE.width}
                      height={ABOUT_PORTRAIT_SIZE.height}
                      onError={() => setImgFailed(true)}
                      className="relative z-10 h-full w-full object-cover object-[50%_18%]"
                    />
                  </>
                ) : (
                  /* Placeholder editorial estilizado si falta la imagen */
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#1F051B] p-6 text-center">
                    <span className="rounded-full border border-[#57094C] bg-[#160213]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.24em] text-[#F0CA63] uppercase">
                      RETRATO EDITORIAL
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Columnas 7 a 12: Esencia y presentación oficial */}
          <div
            ref={bioBlockRef}
            className="flex flex-col justify-center space-y-6 md:col-span-6 md:col-start-7 md:mt-16"
          >
            <p
              data-about-bio
              className="text-base leading-relaxed text-white/85 sm:text-lg"
            >
              {ABOUT_CONTENT.bioLeadPrefix}
              <strong className="font-semibold text-white">
                {ABOUT_CONTENT.bioLeadName}
              </strong>
              {ABOUT_CONTENT.bioLeadSuffix}
            </p>

            <p
              data-about-bio
              className="text-base leading-relaxed text-white/78 sm:text-lg"
            >
              {ABOUT_CONTENT.bioSecond}
            </p>
          </div>
        </div>

        {/* Proceso de Trabajo: Tira Editorial sin Cajas (4 filas horizontales) */}
        <div
          ref={processListRef}
          className="group/process mt-20 sm:mt-28 lg:mt-32"
        >
          {ABOUT_CONTENT.processSteps.map((step) => (
            <div
              key={step.id}
              data-process-row
              data-cursor="active"
              className="group/row relative transition-opacity duration-300 md:group-hover/process:[&:not(:hover)]:opacity-35"
            >
              {/* Línea divisoria fina 1px trazada de izquierda a derecha */}
              <div
                data-process-line
                aria-hidden="true"
                className="h-px w-full bg-white/15 transition-colors duration-300 md:group-hover/row:bg-[#F0CA63]"
              />

              <div
                data-process-content
                className="flex flex-col gap-2.5 py-7 sm:py-8 md:grid md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <h3 className="font-display min-w-0 text-2xl tracking-[0.04em] break-words text-white uppercase transition-all duration-300 md:col-span-4 md:text-3xl md:group-hover/row:translate-x-[12px] md:group-hover/row:text-[#F0CA63]">
                  {step.title}
                </h3>
                <p className="min-w-0 text-sm leading-relaxed break-words text-white/75 transition-colors duration-300 sm:text-base md:col-span-8 md:group-hover/row:text-white/95">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

          {/* Línea divisoria inferior de cierre */}
          <div
            data-process-line
            aria-hidden="true"
            className="h-px w-full bg-white/15"
          />
        </div>
      </div>
    </section>
  );
}
