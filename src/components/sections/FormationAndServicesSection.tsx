"use client";

import React, { useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  EDUCATION_PORTRAIT_SIZE,
  EDUCATION_PORTRAIT_URL,
  FORMATION_CONTENT,
  FORMATION_ITEMS,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";

function GoldSparkle({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export function FormationAndServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);
  const portraitScaleRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const indexListRef = useRef<HTMLDivElement | null>(null);
  const marqueeWrapRef = useRef<HTMLDivElement | null>(null);
  const lane1Ref = useRef<HTMLDivElement | null>(null);
  const lane2Ref = useRef<HTMLDivElement | null>(null);

  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, "");

  const showPhoto = Boolean(EDUCATION_PORTRAIT_URL) && !imgFailed;

  const lane1Skills = FORMATION_CONTENT.complementarySkills;
  const lane2Skills = useMemo(
    () => [
      ...FORMATION_CONTENT.complementarySkills.slice(4),
      ...FORMATION_CONTENT.complementarySkills.slice(0, 4),
    ],
    []
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // 1. Retrato con diplomado: apertura clipPath + retroceso de escala + parallax suave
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
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (portraitScaleRef.current && portraitFrameRef.current) {
        gsap.fromTo(
          portraitScaleRef.current,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: portraitFrameRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (portraitParallaxRef.current && portraitFrameRef.current) {
        gsap.fromTo(
          portraitParallaxRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: portraitFrameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // 2. Índice académico de 3 filas: líneas scaleX 0->1 y contenido en cascada
      if (indexListRef.current) {
        const lines = gsap.utils.toArray<HTMLElement>(
          "[data-edu-line]",
          indexListRef.current
        );
        lines.forEach((line, idx) => {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.85,
              delay: idx * 0.06,
              ease: "power3.inOut",
              clearProps: "transform",
              scrollTrigger: {
                trigger: line,
                start: "top 95%",
                once: true,
              },
            }
          );
        });

        const rowContents = gsap.utils.toArray<HTMLElement>(
          "[data-edu-row-content]",
          indexListRef.current
        );
        gsap.fromTo(
          rowContents,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: indexListRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // 3. Cinta cinética infinita de 2 carriles (Marquee 60 FPS + velocidad scroll + ralentización hover)
      const lane1 = lane1Ref.current;
      const lane2 = lane2Ref.current;
      const marqueeWrap = marqueeWrapRef.current;
      let idleTimer: ReturnType<typeof setTimeout> | null = null;
      let isHovered = false;

      if (lane1 && lane2 && marqueeWrap) {
        const tween1 = gsap.fromTo(
          lane1,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 28,
            ease: "none",
            repeat: -1,
          }
        );

        const tween2 = gsap.fromTo(
          lane2,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 32,
            ease: "none",
            repeat: -1,
          }
        );

        const scrollReactor = ScrollTrigger.create({
          trigger: marqueeWrap,
          start: "top bottom+=120",
          end: "bottom top-=120",
          onEnter: () => {
            tween1.play();
            tween2.play();
          },
          onEnterBack: () => {
            tween1.play();
            tween2.play();
          },
          onLeave: () => {
            tween1.pause();
            tween2.pause();
          },
          onLeaveBack: () => {
            tween1.pause();
            tween2.pause();
          },
          onUpdate: (self) => {
            if (isHovered) return;
            const velocity = self.getVelocity();
            const direction = velocity < -140 ? -1 : 1;
            const boost = Math.min(3.2, 1 + Math.abs(velocity) / 650);

            gsap.to([tween1, tween2], {
              timeScale: direction * boost,
              duration: 0.25,
              overwrite: "auto",
            });

            if (idleTimer) clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
              if (!isHovered) {
                gsap.to([tween1, tween2], {
                  timeScale: 1,
                  duration: 0.8,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
            }, 140);
          },
        });

        const mm = gsap.matchMedia();
        mm.add("(pointer: fine) and (hover: hover)", () => {
          const handleMouseEnter = () => {
            isHovered = true;
            if (idleTimer) clearTimeout(idleTimer);
            gsap.to([tween1, tween2], {
              timeScale: 0.22,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          const handleMouseLeave = () => {
            isHovered = false;
            gsap.to([tween1, tween2], {
              timeScale: 1,
              duration: 0.55,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          marqueeWrap.addEventListener("mouseenter", handleMouseEnter);
          marqueeWrap.addEventListener("mouseleave", handleMouseLeave);

          return () => {
            marqueeWrap.removeEventListener("mouseenter", handleMouseEnter);
            marqueeWrap.removeEventListener("mouseleave", handleMouseLeave);
          };
        });

        return () => {
          if (idleTimer) clearTimeout(idleTimer);
          mm.revert();
          scrollReactor.kill();
        };
      }
    },
    { scope: sectionRef }
  );

  const renderMarqueeTrack = (skills: string[], laneOffset: number) => (
    <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
      {skills.map((skill, idx) => {
        const isDarkPill = (idx + laneOffset) % 2 === 0;
        return (
          <div
            key={`${laneOffset}-${skill}`}
            className={`inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 shadow-2xs select-none ${
              isDarkPill
                ? "bg-[#57094C] text-white"
                : "border border-[#57094C]/18 bg-[#EFE0ED] text-[#57094C]"
            }`}
          >
            <GoldSparkle className="h-3.5 w-3.5 shrink-0" />
            <span className="text-xs font-semibold tracking-wide whitespace-nowrap sm:text-sm">
              {skill}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="formacion"
      className="relative scroll-mt-8 overflow-hidden bg-[#F8F4F8] py-24 sm:py-32"
    >
      {/* Textura sutil de grano fino editorial (opacity: 0.03) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.03]"
      >
        <filter id={`edu-grain-${uid}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#edu-grain-${uid})`} />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= ENCABEZADO MI FORMACIÓN ================= */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionLockup
            baseText={FORMATION_CONTENT.displayBase}
            scriptText={FORMATION_CONTENT.scriptOverlay}
            theme="light"
            surfaceColor="#F8F4F8"
            align="center"
          />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#2A0825]/85 sm:text-base">
            {FORMATION_CONTENT.intro}
          </p>
        </div>

        {/* ================= BLOQUE PRINCIPAL: RETRATO + ÍNDICE (12 COLS) ================= */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Columnas 1 a 4: Fotografía con Diplomado */}
          <div className="mx-auto w-full max-w-[340px] pr-3 pb-3 sm:pr-0 sm:pb-0 lg:col-span-4 lg:max-w-none">
            <div className="relative">
              {/* Marco fino exterior desplazado */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[#57094C]/25"
              />

              {/* Insignia superior "FORMACIÓN CONTINUA" */}
              <div className="absolute -top-3.5 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-[#57094C] px-3.5 py-1.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase shadow-md">
                <GoldSparkle className="h-3 w-3 shrink-0" />
                <span>{FORMATION_CONTENT.portraitBadge}</span>
              </div>

              {/* Contenedor vertical aspect-[3/4] con apertura clipPath */}
              <div
                ref={portraitFrameRef}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#57094C]/20 bg-[#EFE0ED] shadow-[0_20px_50px_rgba(87,9,76,0.12)] will-change-[clip-path]"
              >
                <div
                  ref={portraitScaleRef}
                  className="h-full w-full will-change-transform"
                >
                  <div
                    ref={portraitParallaxRef}
                    className="relative h-[108%] w-full -translate-y-[4%] will-change-transform"
                  >
                    {showPhoto && EDUCATION_PORTRAIT_URL ? (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "radial-gradient(circle at 50% 34%, #FFFFFF 0%, #F5EAF3 52%, #E7D2E5 100%)",
                          }}
                        />
                        <Image
                          src={EDUCATION_PORTRAIT_URL}
                          alt="Fiorella Giannotto sosteniendo su certificado de Community Manager"
                          width={EDUCATION_PORTRAIT_SIZE.width}
                          height={EDUCATION_PORTRAIT_SIZE.height}
                          onError={() => setImgFailed(true)}
                          className="relative z-10 h-full w-full object-cover object-[50%_18%]"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFE0ED] p-6 text-center">
                        <span className="rounded-full border border-[#57094C]/25 bg-white/80 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#57094C] uppercase">
                          RETRATO CON DIPLOMA
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columnas 5 a 12: Índice Editorial de 3 Filas Académicas */}
          <div
            ref={indexListRef}
            className="group/edu lg:col-span-8"
          >
            {FORMATION_ITEMS.map((item) => (
              <article
                key={item.id}
                data-cursor="active"
                className="group/row relative transition-opacity duration-300 md:group-hover/edu:[&:not(:hover)]:opacity-55"
              >
                {/* Línea divisoria 1px trazada de izquierda a derecha */}
                <div
                  data-edu-line
                  aria-hidden="true"
                  className="h-px w-full bg-[#57094C]/20"
                />

                {/* Barrido suave de fondo en #EFE0ED al hacer hover en desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#EFE0ED] transition-transform duration-300 ease-out md:group-hover/row:scale-x-100"
                />

                <div
                  data-edu-row-content
                  className="relative z-10 flex flex-col gap-3 px-2 py-7 sm:px-4 sm:py-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#57094C] px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F0CA63]" />
                      {item.periodTag}
                    </span>
                    <span className="text-xs font-bold tracking-[0.12em] text-[#57094C]/70 uppercase">
                      {item.institution}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl leading-tight tracking-tight text-[#57094C] uppercase transition-transform duration-300 sm:text-3xl md:group-hover/row:translate-x-[10px]">
                    {item.title}
                  </h3>

                  <p className="max-w-3xl text-sm leading-relaxed text-[#2A0825]/85 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}

            {/* Línea divisoria inferior de cierre */}
            <div
              data-edu-line
              aria-hidden="true"
              className="h-px w-full bg-[#57094C]/20"
            />
          </div>
        </div>
      </div>

      {/* ================= BLOQUE INFERIOR: CINTA CINÉTICA (2 CARRILES) ================= */}
      <div className="relative z-10 mt-20 sm:mt-24">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <p className="text-[11px] font-bold tracking-[0.26em] text-[#57094C]/80 uppercase">
            {FORMATION_CONTENT.marqueeSubtitle}
          </p>
        </div>

        <div
          ref={marqueeWrapRef}
          className="relative mt-6 space-y-3.5 overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          {/* Carril 1: Izquierda */}
          <div className="overflow-hidden">
            <div
              ref={lane1Ref}
              className="flex w-max flex-nowrap will-change-transform"
            >
              {renderMarqueeTrack(lane1Skills, 0)}
              {renderMarqueeTrack(lane1Skills, 0)}
            </div>
          </div>

          {/* Carril 2: Derecha (dirección opuesta) */}
          <div className="overflow-hidden">
            <div
              ref={lane2Ref}
              className="flex w-max flex-nowrap will-change-transform"
            >
              {renderMarqueeTrack(lane2Skills, 1)}
              {renderMarqueeTrack(lane2Skills, 1)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
