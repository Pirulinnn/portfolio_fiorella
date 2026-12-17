"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Film, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  VIDEOS_REALIZADOS,
  VIDEOS_SECTION_CONTENT,
  type RealizedVideoItem,
} from "@/data/content";
import { SectionLockup } from "@/components/ui/SectionLockup";
import { useLenisContext } from "@/components/providers/LenisProvider";

const SPROCKET_COUNT = 8;

function SprocketRow() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full items-center justify-between gap-3 px-2"
    >
      {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
        <span
          key={i}
          className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5"
        />
      ))}
    </div>
  );
}

export function VideosSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stripTrackRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previewVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const { stopLenis, startLenis } = useLenisContext();
  const isModalOpenRef = useRef(false);
  const [activeVideo, setActiveVideo] = useState<RealizedVideoItem | null>(
    null
  );
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const markVideoFailed = useCallback((id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const openModal = useCallback(
    (video: RealizedVideoItem) => {
      isModalOpenRef.current = true;
      stopLenis();
      previewVideoRefs.current.forEach((v) => v?.pause());
      setIsMuted(false);
      setIsPlaying(true);
      setActiveVideo(video);
    },
    [stopLenis]
  );

  const closeModal = useCallback(() => {
    isModalOpenRef.current = false;
    setActiveVideo(null);
    startLenis();
    previewVideoRefs.current.forEach((v) => {
      if (v) {
        v.play().catch(() => {});
      }
    });
  }, [startLenis]);

  // Cerrar visor modal con tecla Escape
  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo, closeModal]);

  // Iniciar reproducción con audio al abrir el modal
  useEffect(() => {
    const videoEl = modalVideoRef.current;
    if (!activeVideo || !videoEl) return;

    videoEl.muted = false;
    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Respaldo si el navegador bloquea autoplay con sonido
        videoEl.muted = true;
        setIsMuted(true);
        videoEl.play().catch(() => {});
      });
    }
  }, [activeVideo]);

  const toggleModalPlay = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleModalMute = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  // Coreografía horizontal del carrete con ScrollTrigger (pin + scrub + foco dinámico + pausa fuera de vista)
  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = stripTrackRef.current;
      if (!section || !track) return;

      const updateFrameFocus = () => {
        const viewportCenter = window.innerWidth / 2;
        const falloff = Math.max(220, window.innerWidth * 0.42);

        frameRefs.current.forEach((el) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const dist = Math.min(1, Math.abs(center - viewportCenter) / falloff);

          const opacity = 1 - dist * 0.35;
          const scale = 1.02 - dist * 0.05;
          const isFocused = dist < 0.36;

          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `scale(${scale.toFixed(3)})`;

          const screenBox = el.querySelector<HTMLElement>("[data-frame-box]");
          if (screenBox) {
            screenBox.style.borderColor = isFocused ? "#F0CA63" : "#57094C";
            screenBox.style.boxShadow = isFocused
              ? "0 0 32px rgba(240, 202, 99, 0.24)"
              : "0 12px 30px rgba(0, 0, 0, 0.45)";
          }
        });
      };

      const setPreviewsPlaying = (shouldPlay: boolean) => {
        previewVideoRefs.current.forEach((v) => {
          if (!v) return;
          if (shouldPlay && !isModalOpenRef.current) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      };

      // Pausar videos de vista previa cuando la sección está fuera del viewport (ahorro de GPU/CPU)
      const visibilityTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top bottom+=200",
        end: "bottom top-=200",
        onEnter: () => setPreviewsPlaying(true),
        onEnterBack: () => setPreviewsPlaying(true),
        onLeave: () => setPreviewsPlaying(false),
        onLeaveBack: () => setPreviewsPlaying(false),
      });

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

          const getHorizontalDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          gsap.fromTo(
            track,
            { x: 0 },
            {
              x: () => -getHorizontalDistance(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () =>
                  `+=${Math.round(
                    Math.max(
                      window.innerWidth * (isDesktop ? 1.15 : 1.0),
                      getHorizontalDistance() * (isDesktop ? 1.15 : 1.05)
                    )
                  )}`,
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: updateFrameFocus,
                onRefresh: () => {
                  requestAnimationFrame(updateFrameFocus);
                },
              },
            }
          );

          requestAnimationFrame(updateFrameFocus);
        }
      );

      return () => {
        visibilityTrigger.kill();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="videos"
      className="relative flex h-[100dvh] min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#160213] py-6 text-white sm:py-10 lg:py-12"
    >
      {/* Resplandor ambiental cinematográfico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#57094C]/30 blur-[140px]"
      />

      {/* Encabezado y texto oficial */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
        <SectionLockup
          baseText={VIDEOS_SECTION_CONTENT.displayBase}
          scriptText={VIDEOS_SECTION_CONTENT.scriptOverlay}
          theme="dark"
          align="center"
        />
        <p className="mx-auto mt-3 max-w-3xl text-xs leading-relaxed text-white/80 sm:mt-4 sm:text-sm lg:text-[15px]">
          {VIDEOS_SECTION_CONTENT.intro}
        </p>
      </div>

      {/* Carrete Cinematográfico Horizontal (Celuloide Editorial) */}
      <div className="relative z-10 my-auto w-full overflow-hidden py-3">
        <div
          ref={stripTrackRef}
          className="inline-flex flex-nowrap items-stretch border-y border-[#57094C]/40 bg-[#0D010B] will-change-transform"
        >
          {/* Margen inicial fluido de cinta con perforaciones (centra el 1.º reel en cualquier viewport) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 flex-col justify-between border-r border-[#57094C]/25 py-3"
            style={{
              width:
                "max(2.5rem, calc(50vw - clamp(160px, 25svh, 275px) / 2 - 1.5rem))",
            }}
          >
            <div className="flex justify-around gap-2 overflow-hidden px-2">
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
            </div>
            <div className="flex justify-around gap-2 overflow-hidden px-2">
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
            </div>
          </div>

          {/* Los 5 Fotogramas 9:16 */}
          {VIDEOS_REALIZADOS.map((video, idx) => {
            const hasSrc = Boolean(video.src.trim()) && !failedIds[video.id];
            const hasCaption = Boolean(video.marca.trim() || video.rubro.trim());

            return (
              <div
                key={video.id}
                ref={(el) => {
                  frameRefs.current[idx] = el;
                }}
                className="flex shrink-0 flex-col justify-between border-r border-[#57094C]/25 px-4 py-3 transition-[opacity,transform] duration-150 will-change-transform sm:px-6"
              >
                {/* Franja superior de perforaciones */}
                <SprocketRow />

                {/* Marca técnica discreta */}
                <div className="mt-2.5 mb-2 flex items-center justify-between text-[10px] font-semibold tracking-[0.22em] text-[#F0CA63]/65 uppercase">
                  <span>{video.reelCode}</span>
                  <span>24 FPS</span>
                </div>

                {/* Fotograma vertical 9:16 */}
                <button
                  type="button"
                  onClick={() => openModal(video)}
                  aria-label={`Reproducir ${video.reelCode} con sonido`}
                  data-cursor="pill"
                  data-cursor-text="VER REEL"
                  data-frame-box
                  className="group relative block aspect-[9/16] overflow-hidden rounded-md border border-[#57094C] bg-[#160213] text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0CA63]"
                  style={{
                    width: "clamp(160px, 25svh, 275px)",
                  }}
                >
                  {hasSrc ? (
                    <video
                      ref={(el) => {
                        previewVideoRefs.current[idx] = el;
                      }}
                      src={video.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={() => markVideoFailed(video.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1F051B] to-[#0D010B] p-4 text-center">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F0CA63]/40 bg-[#57094C]/50 text-[#F0CA63]">
                        <Film className="h-5 w-5" />
                      </span>
                      <span className="mt-3 text-[11px] font-bold tracking-[0.2em] text-[#F0CA63] uppercase">
                        {video.reelCode}
                      </span>
                      <span className="mt-1 text-[11px] text-white/60">
                        Fotograma 9:16 en espera
                      </span>
                    </div>
                  )}

                  {/* Sutil indicador de audio/play al hover */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0D010B]/10 transition-colors duration-300 group-hover:bg-[#0D010B]/25">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F0CA63]/70 bg-[#160213]/75 text-[#F0CA63] opacity-85 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                </button>

                {/* Pie opcional de marca y rubro (solo si se definen en content.ts) */}
                {hasCaption && (
                  <div className="mt-2.5 text-center">
                    {video.marca.trim() && (
                      <h3 className="truncate text-sm font-semibold text-white">
                        {video.marca}
                      </h3>
                    )}
                    {video.rubro.trim() && (
                      <p className="mt-0.5 truncate text-[11px] font-medium tracking-[0.14em] text-[#F0CA63] uppercase">
                        {video.rubro}
                      </p>
                    )}
                  </div>
                )}

                {/* Franja inferior de perforaciones */}
                <div className="mt-3">
                  <SprocketRow />
                </div>
              </div>
            );
          })}

          {/* Margen final fluido de cinta con perforaciones (centra el 5.º reel al terminar el scroll) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 flex-col justify-between py-3"
            style={{
              width:
                "max(2.5rem, calc(50vw - clamp(160px, 25svh, 275px) / 2 - 1.5rem))",
            }}
          >
            <div className="flex justify-around gap-2 overflow-hidden px-2">
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
            </div>
            <div className="flex justify-around gap-2 overflow-hidden px-2">
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
              <span className="h-2.5 w-4 shrink-0 rounded-sm bg-[#F0CA63]/35 sm:h-3 sm:w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Indicación discreta de desplazamiento e interacción */}
      <div className="relative z-10 mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 text-center text-[10px] font-semibold tracking-[0.2em] text-[#F0CA63]/75 uppercase sm:tracking-[0.24em]">
        <span>Desliza para recorrer el carrete</span>
        <span className="hidden h-1 w-1 rounded-full bg-[#F0CA63] sm:inline-block" />
        <span>Toca un reel para ver con audio</span>
      </div>

      {/* Visor Modal Interactivo en Portal (document.body, z-[70]) para anclarse siempre
          al viewport real sin heredar el transform del pin GSAP y cubriendo el menú flotante */}
      {activeVideo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Reproductor de ${activeVideo.reelCode}`}
            data-lenis-prevent
            onClick={closeModal}
            className="fixed inset-0 z-[70] flex h-[100dvh] w-screen items-center justify-center bg-[#0D010B]/95 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full w-full max-w-[420px] flex-col rounded-2xl border border-[#F0CA63]/40 bg-[#160213] p-3.5 shadow-[0_30px_90px_rgba(0,0,0,0.8)] sm:p-4"
            >
              {/* Barra superior fija: siempre visible y sin solaparse con el botón del menú */}
              <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#57094C] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#F0CA63] uppercase">
                    {activeVideo.reelCode}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                    24 FPS
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Cerrar reproductor"
                  data-cursor="pointer"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F0CA63]/55 bg-[#57094C] text-[#F0CA63] shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Visor central elástico 9:16: encaja íntegro en vertical y horizontal sin empujar la X */}
              <div className="flex min-h-0 flex-1 items-center justify-center">
                <div
                  className="relative aspect-[9/16] max-h-full max-w-full overflow-hidden rounded-xl border border-[#57094C] bg-[#0D010B]"
                  style={{
                    height:
                      "min(calc(100dvh - 11.5rem), calc((min(100vw, 420px) - 4.25rem) * 16 / 9))",
                  }}
                >
                  {activeVideo.src.trim() && !failedIds[activeVideo.id] ? (
                    <video
                      ref={modalVideoRef}
                      src={activeVideo.src}
                      autoPlay
                      loop
                      playsInline
                      muted={isMuted}
                      onClick={toggleModalPlay}
                      onError={() => markVideoFailed(activeVideo.id)}
                      className="h-full w-full cursor-pointer object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Film className="h-8 w-8 text-[#F0CA63]" />
                      <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-[#F0CA63] uppercase">
                        {activeVideo.reelCode}
                      </p>
                      <p className="mt-1 text-xs text-white/65">
                        Video no disponible en este navegador
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Controles inferiores fijos (áreas táctiles >= 48px) */}
              <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={toggleModalPlay}
                    aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
                    data-cursor="pointer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F0CA63] px-5 py-2 text-[11px] font-bold tracking-[0.16em] text-[#57094C] uppercase transition-transform hover:scale-[1.03] active:scale-95"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 fill-current" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Reproducir</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleModalMute}
                    aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                    data-cursor="pointer"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F0CA63]/45 bg-[#57094C]/80 text-[#F0CA63] transition-colors hover:bg-[#57094C] active:scale-95"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {(activeVideo.marca.trim() || activeVideo.rubro.trim()) && (
                  <div className="min-w-0 text-right">
                    {activeVideo.marca.trim() && (
                      <p className="truncate text-xs font-semibold text-white">
                        {activeVideo.marca}
                      </p>
                    )}
                    {activeVideo.rubro.trim() && (
                      <p className="truncate text-[10px] tracking-[0.14em] text-[#F0CA63] uppercase">
                        {activeVideo.rubro}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
