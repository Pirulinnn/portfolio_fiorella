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
  stopLenis: () => void;
  startLenis: () => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  isPreloaderDone: false,
  completePreloader: () => {},
  stopLenis: () => {},
  startLenis: () => {},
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

    // Sincronizar ScrollTrigger cuando cambia la altura real del documento (imágenes/videos/fuentes)
    let lastHeight = document.body.scrollHeight;
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight;
      if (Math.abs(nextHeight - lastHeight) > 8) {
        lastHeight = nextHeight;
        if (refreshTimer) clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 220);
      }
    });
    resizeObserver.observe(document.body);

    const onWindowLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onWindowLoad);

    return () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener("load", onWindowLoad);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, []);

  const stopLenis = useCallback(() => {
    document.documentElement.classList.add("lenis-stopped");
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
  }, []);

  const startLenis = useCallback(() => {
    document.documentElement.classList.remove("lenis-stopped");
    if (lenisRef.current) {
      lenisRef.current.start();
    }
  }, []);

  const completePreloader = useCallback(() => {
    setIsPreloaderDone(true);
    startLenis();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [startLenis]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.3,
          force: true,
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
      value={{ isPreloaderDone, completePreloader, stopLenis, startLenis, scrollTo }}
    >
      {children}
    </LenisContext.Provider>
  );
}
