"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface LenisContextValue {
  isPreloaderDone: boolean;
  completePreloader: () => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  isPreloaderDone: false,
  completePreloader: () => {},
  scrollTo: () => {},
});

export function useLenisContext() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  useEffect(() => {
    // Asegurar inicio arriba para la coreografía del Preloader y Hero
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Regla crítica: Lenis inicia bloqueado hasta finalizar la entrada del Preloader
    lenis.stop();
    document.documentElement.classList.add("lenis-stopped");

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, []);

  const completePreloader = useCallback(() => {
    setIsPreloaderDone(true);
    document.documentElement.classList.remove("lenis-stopped");
    if (lenisRef.current) {
      lenisRef.current.start();
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }
      if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <LenisContext.Provider
      value={{ isPreloaderDone, completePreloader, scrollTo }}
    >
      {children}
    </LenisContext.Provider>
  );
}
