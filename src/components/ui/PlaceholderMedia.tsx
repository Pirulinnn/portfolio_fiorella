"use client";

import React from "react";
import { Film, ImageIcon } from "lucide-react";
import type { MediaSlot } from "@/data/placeholders";

interface PlaceholderMediaProps {
  slot: MediaSlot;
  variant?: "portal" | "portrait" | "reel";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Contenedor estructural neutro para fotografía o video temporal.
 * Si se asigna videoUrl en placeholders.ts, renderiza <video> blindado con
 * autoPlay, muted, loop y playsInline.
 */
export function PlaceholderMedia({
  slot,
  variant = "reel",
  className = "",
  children,
}: PlaceholderMediaProps) {
  const Icon = variant === "portrait" ? ImageIcon : Film;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ aspectRatio: slot.aspectRatio }}
    >
      {slot.videoUrl ? (
        <video
          src={slot.videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FAF7FA] via-[#F7D1E6]/55 to-[#57094C]/20 p-5">
          {/* Retícula estructural sutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(87, 9, 76, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(87, 9, 76, 0.12) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Halo orgánico en movimiento */}
          <div
            aria-hidden="true"
            className="animate-pulse-aura pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#F7D1E6] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#57094C]/20 blur-2xl"
          />

          {/* Cabecera técnica del placeholder */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#57094C] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F0CA63] uppercase">
              <Icon className="h-3 w-3" />
              PROTOTIPO
            </span>
            <span className="rounded-full border border-[#57094C]/20 bg-white/80 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#57094C]">
              {slot.aspectRatio.replace(/\s+/g, "")}
            </span>
          </div>

          {/* Centro visual neutro */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#57094C]/20 bg-white/75 text-[#57094C] shadow-sm backdrop-blur-xs">
              <Icon className="h-6 w-6" />
            </div>
            <p className="font-display text-xl tracking-wide text-[#57094C] uppercase sm:text-2xl">
              {slot.label}
            </p>
            <p className="mt-1 max-w-[24ch] text-xs font-medium text-[#57094C]/75">
              {slot.sublabel}
            </p>
          </div>

          {/* Pie estructural */}
          <div className="relative z-10 flex items-center justify-between border-t border-[#57094C]/15 pt-3 text-[11px] font-semibold tracking-wider text-[#57094C]/70 uppercase">
            <span>SLOT TEMPORAL</span>
            <span className="h-2 w-2 rounded-full bg-[#57094C]/50" />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
