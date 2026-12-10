"use client";

import React, { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface AnimatedBrandLogoProps {
  /** "static": se renderiza ya dibujado, sin animación (p. ej. pantalla del teléfono del Hero). */
  mode: "preloader" | "footer" | "static";
  onComplete?: () => void;
  className?: string;
}

/**
 * Isotipo vectorial oficial de Fiorella Giannotto:
 * - Letras caligráficas entrelazadas "FG" animables vía strokeDashoffset
 * - Dos líneas paralelas horizontales que enmarcan "COMMUNITY MANAGER"
 * - Dos destellos dorados (#F0CA63) de 4 puntas en los extremos
 */
export function AnimatedBrandLogo({
  mode,
  onComplete,
  className = "",
}: AnimatedBrandLogoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const maskId = useId().replace(/:/g, "");

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || mode === "static") return;

      const drawPaths = gsap.utils.toArray<SVGGeometryElement>(
        "[data-fg-stroke]",
        container
      );
      const bars = gsap.utils.toArray<SVGLineElement>(
        "[data-fg-bar]",
        container
      );
      const sparkles = gsap.utils.toArray<SVGPathElement>(
        "[data-fg-sparkle]",
        container
      );
      const subtitle = container.querySelector<SVGTextElement>("[data-fg-text]");

      drawPaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      bars.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.set(sparkles, {
        scale: 0,
        rotation: -35,
        transformOrigin: "center center",
        opacity: 0,
      });

      if (subtitle) {
        gsap.set(subtitle, { opacity: 0, y: 4 });
      }

      const tl = gsap.timeline({
        ...(mode === "footer"
          ? {
              scrollTrigger: {
                trigger: container,
                start: "top 88%",
                once: true,
              },
            }
          : {}),
        onComplete: () => {
          onComplete?.();
        },
      });

      // 1. Trazado caligráfico progresivo de "F" y "G"
      tl.to(drawPaths, {
        strokeDashoffset: 0,
        duration: mode === "preloader" ? 1.25 : 1.4,
        stagger: 0.14,
        ease: mode === "preloader" ? "power2.inOut" : "power2.out",
      });

      // 2. Líneas paralelas del emblema
      tl.to(
        bars,
        {
          strokeDashoffset: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.45"
      );

      // 3. Aparición de "COMMUNITY MANAGER"
      if (subtitle) {
        tl.to(
          subtitle,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }

      // 4. Destellos dorados (#F0CA63) de 4 puntas con escala sutil
      tl.to(
        sparkles,
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: "back.out(1.8)",
        },
        "-=0.3"
      );

      if (mode === "preloader") {
        tl.to(
          sparkles,
          {
            scale: 1.15,
            duration: 0.25,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          "+=0.05"
        );
      }
    },
    { scope: containerRef, dependencies: [mode] }
  );

  // Colores adaptados al fondo inmersivo #160213: trazos dorados luminosos (#F0CA63)
  const strokeColor = "#F0CA63";

  return (
    <div ref={containerRef} className={`inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Monograma FG - Fiorella Giannotto Community Manager"
      >
        <defs>
          {/* Máscara para crear la franja limpia entre las dos líneas paralelas */}
          <mask id={`fg-band-mask-${maskId}`}>
            <rect x="0" y="0" width="360" height="220" fill="white" />
            <rect x="30" y="102" width="300" height="24" fill="black" />
          </mask>
        </defs>

        {/* Letras FG entrelazadas con corte limpio en la banda central */}
        <g mask={`url(#fg-band-mask-${maskId})`}>
          {/* F — Barra superior caligráfica */}
          <path
            data-fg-stroke
            d="M122 57 C110 56, 102 47, 114 40 C128 33, 166 37, 198 37"
            stroke={strokeColor}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* F — Tallo diagonal descendente y remate inferior */}
          <path
            data-fg-stroke
            d="M161 38 C144 68, 128 118, 108 134 C96 143, 82 140, 81 131"
            stroke={strokeColor}
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* F — Barra transversal media */}
          <path
            data-fg-stroke
            d="M132 82 C148 81, 166 81, 174 84 C176 85, 174 90, 171 92"
            stroke={strokeColor}
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* G — Arco superior caligráfico entrelazado */}
          <path
            data-fg-stroke
            d="M250 67 C264 46, 254 34, 232 37 C202 41, 178 74, 177 109 C176 135, 196 144, 218 134"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* G — Travesaño y lazo descendente */}
          <path
            data-fg-stroke
            d="M214 96 C210 89, 218 84, 236 84 C252 84, 260 84, 267 84 M254 85 C242 122, 234 166, 210 183 C191 196, 167 190, 169 172"
            stroke={strokeColor}
            strokeWidth="5.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Dos líneas paralelas delgadas que enmarcan "COMMUNITY MANAGER" */}
        <line
          data-fg-bar
          x1="46"
          y1="102"
          x2="300"
          y2="102"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          data-fg-bar
          x1="46"
          y1="126"
          x2="306"
          y2="126"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Texto institucional entre líneas */}
        <text
          data-fg-text
          x="176"
          y="118.5"
          textAnchor="middle"
          fill="#F0CA63"
          className="font-sans"
          style={{
            fontSize: "12.5px",
            fontWeight: 500,
            letterSpacing: "0.32em",
          }}
        >
          COMMUNITY MANAGER
        </text>

        {/* Destello dorado izquierdo (4 puntas) */}
        <path
          data-fg-sparkle
          d="M120 67 L123 76 L132 79 L123 82 L120 91 L117 82 L108 79 L117 76 Z"
          fill="#F0CA63"
        />

        {/* Destello dorado derecho en extremo de línea superior (4 puntas) */}
        <path
          data-fg-sparkle
          d="M304 89 L307.2 98.8 L317 102 L307.2 105.2 L304 115 L300.8 105.2 L291 102 L300.8 98.8 Z"
          fill="#F0CA63"
        />
      </svg>
    </div>
  );
}
