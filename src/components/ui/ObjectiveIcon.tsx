"use client";

import React from "react";
import type { ObjectiveIconKind } from "@/data/content";

interface ObjectiveIconProps {
  kind: ObjectiveIconKind;
  className?: string;
}

/**
 * Íconos SVG vectoriales diseñados para animarse con GSAP al activarse cada nodo
 * en la ruta de Objetivos Estratégicos.
 */
export function ObjectiveIcon({ kind, className = "h-6 w-6" }: ObjectiveIconProps) {
  switch (kind) {
    case "identity":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Marco geométrico que rota y se alinea */}
          <rect
            data-icon-frame
            x="6.5"
            y="6.5"
            width="23"
            height="23"
            rx="5"
            stroke="#F0CA63"
            strokeWidth="2"
          />
          {/* Destello central de 4 puntas */}
          <path
            data-icon-sparkle
            d="M18 10.5 L19.9 16.1 L25.5 18 L19.9 19.9 L18 25.5 L16.1 19.9 L10.5 18 L16.1 16.1 Z"
            fill="#F0CA63"
          />
        </svg>
      );

    case "capture":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Aro externo e interno en expansión */}
          <circle
            data-icon-ring
            cx="18"
            cy="18"
            r="13"
            stroke="#F0CA63"
            strokeOpacity="0.55"
            strokeWidth="1.75"
          />
          <circle
            data-icon-ring
            cx="18"
            cy="18"
            r="8"
            stroke="#F0CA63"
            strokeWidth="1.75"
          />
          {/* Aguja de brújula */}
          <path
            data-icon-needle
            d="M23.5 12.5 L19.6 19.6 L12.5 23.5 L16.4 16.4 Z"
            fill="#F0CA63"
          />
        </svg>
      );

    case "loyalty":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Dos anillos entrelazados */}
          <circle
            data-icon-link-left
            cx="14.5"
            cy="18"
            r="7.5"
            stroke="#F0CA63"
            strokeWidth="2.2"
          />
          <circle
            data-icon-link-right
            cx="21.5"
            cy="18"
            r="7.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <circle
            data-icon-core
            cx="18"
            cy="18"
            r="2.2"
            fill="#F0CA63"
          />
        </svg>
      );

    case "production":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Fotograma vertical 9:16 */}
          <rect
            data-icon-stroke
            x="9.5"
            y="4.5"
            width="17"
            height="27"
            rx="4"
            stroke="#F0CA63"
            strokeWidth="2.1"
          />
          {/* Botón play dinámico */}
          <path
            data-icon-play
            d="M15.8 13.8 L22.6 18 L15.8 22.2 Z"
            fill="#F0CA63"
          />
        </svg>
      );

    case "growth":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Trazo ascendente de crecimiento */}
          <path
            data-icon-stroke
            d="M6.5 26.5 L14 19 L19.5 22.5 L29 10.5"
            stroke="#F0CA63"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Punta ascendente */}
          <path
            data-icon-peak
            d="M23 10.5 H29 V16.5"
            stroke="#F0CA63"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
