import React from "react";

interface SectionLockupProps {
  baseText: string;
  scriptText: string;
  theme?: "light" | "dark";
  surfaceColor?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  size?: "hero" | "section" | "compact";
  revealAttr?: boolean;
}

/**
 * Lockup tipográfico obligatorio estilo referencia:
 * - Línea base: Display condensada ultra-gruesa en mayúsculas
 * - Palabra superpuesta: Caligráfica cursiva en diagonal sobre el borde inferior derecho
 */
export function SectionLockup({
  baseText,
  scriptText,
  theme = "light",
  surfaceColor = "#FFFFFF",
  align = "center",
  as = "h2",
  size = "section",
  revealAttr = false,
}: SectionLockupProps) {
  const Tag = as;
  const isLight = theme === "light";

  const displaySizeClass =
    size === "hero"
      ? "text-[clamp(3rem,14vw,8rem)] leading-[0.86]"
      : size === "compact"
        ? "text-[clamp(2.2rem,10vw,4.1rem)] lg:text-[clamp(2.85rem,4.4vw,4.1rem)] leading-[0.88]"
        : "text-[clamp(2.3rem,10.5vw,5.5rem)] leading-[0.88]";

  const scriptSizeClass =
    size === "hero"
      ? "text-[clamp(2.25rem,9vw,6rem)]"
      : size === "compact"
        ? "text-[clamp(1.8rem,7.2vw,3.3rem)] lg:text-[clamp(2.35rem,3.6vw,3.3rem)]"
        : "text-[clamp(1.9rem,7.8vw,4.5rem)]";

  return (
    <div
      className={`inline-flex max-w-full flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <div className="relative inline-block max-w-full">
        <Tag
          {...(revealAttr ? { "data-lockup-base": "true" } : {})}
          className={`font-display max-w-full tracking-tight break-words uppercase select-none ${displaySizeClass} ${
            isLight ? "text-[#57094C]" : "text-white"
          }`}
        >
          {baseText}
        </Tag>

        <span
          {...(revealAttr ? { "data-lockup-script": "true" } : {})}
          className={`font-script pointer-events-none relative -mt-2.5 mr-0 block -rotate-4 self-end text-right sm:-mt-5 sm:-mr-3 lg:-mt-6 ${scriptSizeClass} ${
            isLight
              ? "text-[#57094C]"
              : "text-[#F0CA63] drop-shadow-[0_4px_18px_rgba(22,2,19,0.85)]"
          }`}
          style={
            isLight
              ? {
                  WebkitTextStroke: `5px ${surfaceColor}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 2px 14px ${surfaceColor}`,
                }
              : undefined
          }
        >
          {scriptText}
        </span>
      </div>
    </div>
  );
}
