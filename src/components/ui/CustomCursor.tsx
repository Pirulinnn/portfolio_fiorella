"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Cursor personalizado global.
 * Regla estricta: prohibido usar useState para coordenadas.
 * Todo el seguimiento de puntero se ejecuta vía gsap.quickTo() sobre x e y,
 * encapsulado en useGSAP() + gsap.matchMedia() y oculto en dispositivos táctiles
 * tanto por JS como por CSS (@media (pointer: coarse), (hover: none)).
 */
export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!wrapper || !ring || !label) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          hasFinePointer: "(pointer: fine) and (hover: hover)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { hasFinePointer, reduceMotion } = context.conditions as {
            hasFinePointer: boolean;
            reduceMotion: boolean;
          };

          if (!hasFinePointer) {
            document.documentElement.classList.remove("has-custom-cursor");
            gsap.set(wrapper, { opacity: 0 });
            return;
          }

          document.documentElement.classList.add("has-custom-cursor");

          gsap.set(wrapper, {
            xPercent: -50,
            yPercent: -50,
            opacity: 0,
            scale: 0.7,
          });

          const quickX = gsap.quickTo(wrapper, "x", {
            duration: reduceMotion ? 0.01 : 0.32,
            ease: "power3.out",
          });
          const quickY = gsap.quickTo(wrapper, "y", {
            duration: reduceMotion ? 0.01 : 0.32,
            ease: "power3.out",
          });

          let isVisible = false;
          let activeTarget: HTMLElement | null = null;

          const setCursorDefault = () => {
            label.textContent = "";
            label.style.opacity = "0";
            gsap.to(ring, {
              width: 18,
              height: 18,
              backgroundColor: "rgba(87, 9, 76, 0.9)",
              borderColor: "rgba(240, 202, 99, 0.9)",
              duration: 0.25,
              ease: "power3.out",
            });
          };

          const setCursorActive = (mode: string, text: string) => {
            const hasText = Boolean(text);
            label.textContent = text;
            label.style.opacity = hasText ? "1" : "0";

            if (hasText) {
              gsap.to(ring, {
                width: Math.max(96, text.length * 9.5 + 32),
                height: mode === "reel" ? 96 : 44,
                backgroundColor: mode === "dark-cta" ? "#F0CA63" : "#57094C",
                borderColor: "#F0CA63",
                duration: 0.28,
                ease: "power3.out",
              });
              label.style.color = mode === "dark-cta" ? "#57094C" : "#F0CA63";
            } else if (mode === "magnetic") {
              gsap.to(ring, {
                width: 56,
                height: 56,
                backgroundColor: "rgba(240, 202, 99, 0.16)",
                borderColor: "#F0CA63",
                duration: 0.26,
                ease: "power3.out",
              });
            } else if (mode === "active") {
              gsap.to(ring, {
                width: 48,
                height: 48,
                backgroundColor: "rgba(240, 202, 99, 0.14)",
                borderColor: "#F0CA63",
                duration: 0.24,
                ease: "power3.out",
              });
            } else {
              gsap.to(ring, {
                width: 42,
                height: 42,
                backgroundColor: "rgba(87, 9, 76, 0.16)",
                borderColor: "#57094C",
                duration: 0.25,
                ease: "power3.out",
              });
            }
          };

          const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            if (!isVisible) {
              isVisible = true;
              gsap.to(wrapper, { opacity: 1, scale: 1, duration: 0.2 });
            }
            quickX(e.clientX);
            quickY(e.clientY);
          };

          const handlePointerOver = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
              "[data-cursor], [data-cursor-text], a, button"
            );
            if (!target) {
              if (activeTarget) {
                activeTarget = null;
                setCursorDefault();
              }
              return;
            }

            if (target === activeTarget) return;
            activeTarget = target;

            const mode = target.getAttribute("data-cursor") || "interactive";
            const text = target.getAttribute("data-cursor-text") || "";
            setCursorActive(mode, text);
          };

          const handlePointerOut = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const related = e.relatedTarget as HTMLElement | null;
            if (!related) {
              isVisible = false;
              activeTarget = null;
              gsap.to(wrapper, { opacity: 0, duration: 0.2 });
              return;
            }
            const nextTarget = related.closest<HTMLElement>(
              "[data-cursor], [data-cursor-text], a, button"
            );
            if (!nextTarget && activeTarget) {
              activeTarget = null;
              setCursorDefault();
            }
          };

          const handlePointerDown = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            gsap.to(wrapper, { scale: 0.85, duration: 0.12, ease: "power2.out" });
          };

          const handlePointerUp = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            gsap.to(wrapper, { scale: 1, duration: 0.2, ease: "power2.out" });
          };

          window.addEventListener("pointermove", handlePointerMove, {
            passive: true,
          });
          document.addEventListener("pointerover", handlePointerOver, {
            passive: true,
          });
          document.addEventListener("pointerout", handlePointerOut, {
            passive: true,
          });
          window.addEventListener("pointerdown", handlePointerDown, {
            passive: true,
          });
          window.addEventListener("pointerup", handlePointerUp, {
            passive: true,
          });

          return () => {
            document.documentElement.classList.remove("has-custom-cursor");
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerover", handlePointerOver);
            document.removeEventListener("pointerout", handlePointerOut);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointerup", handlePointerUp);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="custom-cursor-root pointer-events-none fixed top-0 left-0 z-[9999] hidden opacity-0 md:block"
    >
      <div
        ref={ringRef}
        className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#F0CA63]/90 bg-[#57094C]/90 shadow-lg backdrop-blur-xs"
      >
        <span
          ref={labelRef}
          className="px-2 text-center text-[10px] font-bold tracking-[0.18em] uppercase opacity-0 transition-opacity duration-150 select-none"
        />
      </div>
    </div>
  );
}
