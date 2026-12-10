"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface MagneticElementProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Aplica atracción magnética sutil mediante gsap.quickTo() en escritorio.
 */
export function MagneticElement({
  children,
  strength = 0.28,
  className = "",
}: MagneticElementProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = rootRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(pointer: fine) and (hover: hover)", () => {
        const xTo = gsap.quickTo(el, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(el, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const handleMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * strength);
          yTo(relY * strength);
        };

        const handleLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener("mousemove", handleMove);
        el.addEventListener("mouseleave", handleLeave);

        return () => {
          el.removeEventListener("mousemove", handleMove);
          el.removeEventListener("mouseleave", handleLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [strength] }
  );

  return (
    <div ref={rootRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
