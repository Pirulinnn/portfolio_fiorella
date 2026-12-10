"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionLockup } from "@/components/ui/SectionLockup";
import { useLenisContext } from "@/components/providers/LenisProvider";
import {
  CONTACT_INFO,
  FOOTER_CONTENT,
  FOOTER_LOGO_SIZE,
  FOOTER_LOGO_URL,
} from "@/data/content";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function InstagramIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GmailIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
      <path d="M6.5 19.5v-8.8" />
      <path d="M17.5 19.5v-8.8" />
    </svg>
  );
}

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardsGridRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const { scrollTo } = useLenisContext();

  const instagramUrlClean = CONTACT_INFO.instagramUrl.trim();
  const hasInstagram =
    Boolean(instagramUrlClean) && instagramUrlClean !== "#";
  const instagramDisplay =
    CONTACT_INFO.instagramHandle.trim() || "@fiorellagiannotto";

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_INFO.email;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedEmail(false);
      }, 2000);
    } catch {
      // Silencioso si el navegador restringe el acceso al portapapeles
    }
  };

  useGSAP(
    () => {
      if (headerRef.current) {
        gsap.fromTo(
          "[data-footer-head]",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      // Entrada escalonada de las 3 tarjetas de contacto
      if (cardsGridRef.current) {
        gsap.fromTo(
          "[data-contact-card]",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: cardsGridRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: quoteRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // Aparición suave del logotipo sin fondo (sin animación de trazos)
      if (logoWrapRef.current) {
        gsap.fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: logoWrapRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      id="contacto"
      className="relative scroll-mt-8 overflow-hidden bg-[#160213] pt-24 pb-10 text-white sm:pt-32 sm:pb-12"
    >
      {/* Degradado superior diferenciador + resplandor ambiental morado (#57094C/25) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{
          background:
            "linear-gradient(to bottom, rgba(87, 9, 76, 0.22) 0%, rgba(22, 2, 19, 0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#57094C]/25 blur-[135px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= ENCABEZADO CENTRADO ================= */}
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <div data-footer-head>
            <SectionLockup
              baseText={FOOTER_CONTENT.displayBase}
              scriptText={FOOTER_CONTENT.scriptOverlay}
              theme="dark"
              align="center"
            />
          </div>

          <p
            data-footer-head
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
          >
            {FOOTER_CONTENT.intro}
          </p>
        </div>

        {/* ================= 3 TARJETAS DE CONTACTO CON ICONOS ================= */}
        <div
          ref={cardsGridRef}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {/* Tarjeta 1: WhatsApp (Canal Principal Destacado) */}
          <div data-contact-card className="h-full">
            <a
              href={CONTACT_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pill"
              data-cursor-text="ABRIR"
              className="group/card flex h-full flex-col justify-between rounded-2xl border border-[#F0CA63]/60 bg-[#57094C] p-6 text-white shadow-[0_24px_56px_rgba(87,9,76,0.38)] transition-[transform,border-color,box-shadow] duration-300 ease-out sm:p-8 md:hover:-translate-y-[8px] md:hover:border-[#F0CA63] md:hover:shadow-[0_32px_68px_rgba(240,202,99,0.16)]"
            >
              <div>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#F0CA63]/45 bg-[#160213]/40 text-[#F0CA63] transition-transform duration-300 ease-out md:group-hover/card:scale-[1.08]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>

                <p className="mt-7 text-[11px] font-bold tracking-[0.22em] text-[#F0CA63] uppercase">
                  {FOOTER_CONTENT.channels.whatsapp.label}
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                  {CONTACT_INFO.whatsappDisplay}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {FOOTER_CONTENT.channels.whatsapp.subtitle}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-xs font-bold tracking-[0.18em] text-[#F0CA63] uppercase">
                <span>{FOOTER_CONTENT.channels.whatsapp.actionLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 md:group-hover/card:translate-x-1 md:group-hover/card:-translate-y-1" />
              </div>
            </a>
          </div>

          {/* Tarjeta 2: Instagram */}
          <div data-contact-card className="h-full">
            <a
              href={hasInstagram ? instagramUrlClean : "#contacto"}
              target={hasInstagram ? "_blank" : undefined}
              rel={hasInstagram ? "noopener noreferrer" : undefined}
              data-cursor="pill"
              data-cursor-text="ABRIR"
              className="group/card flex h-full flex-col justify-between rounded-2xl border border-[#57094C]/50 bg-[#1F051B] p-6 text-white transition-[transform,border-color,box-shadow] duration-300 ease-out sm:p-8 md:hover:-translate-y-[8px] md:hover:border-[#F0CA63] md:hover:shadow-[0_28px_60px_rgba(87,9,76,0.3)]"
            >
              <div>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#F0CA63]/30 bg-[#57094C]/35 text-[#F0CA63] transition-transform duration-300 ease-out md:group-hover/card:scale-[1.08]">
                  <InstagramIcon className="h-6 w-6" />
                </span>

                <p className="mt-7 text-[11px] font-bold tracking-[0.22em] text-white/60 uppercase transition-colors duration-300 md:group-hover/card:text-[#F0CA63]">
                  {FOOTER_CONTENT.channels.instagram.label}
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-tight break-words text-white sm:text-[26px]">
                  {instagramDisplay}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {FOOTER_CONTENT.channels.instagram.subtitle}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold tracking-[0.18em] text-[#F0CA63] uppercase">
                <span>{FOOTER_CONTENT.channels.instagram.actionLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 md:group-hover/card:translate-x-1 md:group-hover/card:-translate-y-1" />
              </div>
            </a>
          </div>

          {/* Tarjeta 3: Correo Gmail */}
          <div data-contact-card className="h-full">
            <article
              data-cursor="pill"
              data-cursor-text="ABRIR"
              className="group/card flex h-full flex-col justify-between rounded-2xl border border-[#57094C]/50 bg-[#1F051B] p-6 text-white transition-[transform,border-color,box-shadow] duration-300 ease-out sm:p-8 md:hover:-translate-y-[8px] md:hover:border-[#F0CA63] md:hover:shadow-[0_28px_60px_rgba(87,9,76,0.3)]"
            >
              <div>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#F0CA63]/30 bg-[#57094C]/35 text-[#F0CA63] transition-transform duration-300 ease-out md:group-hover/card:scale-[1.08]">
                  <GmailIcon className="h-6 w-6" />
                </span>

                <p className="mt-7 text-[11px] font-bold tracking-[0.22em] text-white/60 uppercase transition-colors duration-300 md:group-hover/card:text-[#F0CA63]">
                  {FOOTER_CONTENT.channels.gmail.label}
                </p>

                <h3 className="mt-2 text-[15px] font-bold tracking-tight break-all text-white sm:text-xl lg:text-[22px]">
                  {CONTACT_INFO.email}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {FOOTER_CONTENT.channels.gmail.subtitle}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                <a
                  href={CONTACT_INFO.emailHref}
                  data-cursor="pill"
                  data-cursor-text="ABRIR"
                  className="inline-flex min-h-[48px] items-center gap-1.5 py-2 text-xs font-bold tracking-[0.18em] text-[#F0CA63] uppercase transition-colors duration-200 hover:text-white"
                >
                  <span>{FOOTER_CONTENT.channels.gmail.actionLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 md:group-hover/card:translate-x-0.5 md:group-hover/card:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="active"
                  aria-label="Copiar dirección de correo Gmail"
                  className={`inline-flex min-h-[48px] items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 ${
                    copiedEmail
                      ? "border-[#F0CA63] bg-[#F0CA63]/15 text-[#F0CA63]"
                      : "border-white/20 bg-white/5 text-white/75 hover:border-[#F0CA63]/70 hover:text-[#F0CA63]"
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{FOOTER_CONTENT.channels.gmail.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{FOOTER_CONTENT.channels.gmail.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          </div>
        </div>

        {/* ================= CIERRE MONUMENTAL: FRASE + LOGOTIPO SIN FONDO ================= */}
        <div className="mt-16 border-t border-white/10 pt-12 text-center">
          <blockquote
            ref={quoteRef}
            className="mx-auto max-w-3xl text-center text-2xl leading-relaxed font-light tracking-tight text-white/95 md:text-4xl md:leading-relaxed"
          >
            &ldquo;Transmito la{" "}
            <span className="font-script inline-block px-1 text-[1.42em] leading-none font-normal text-[#F0CA63]">
              esencia auténtica
            </span>{" "}
            de cada marca, porque lo que se comparte con el{" "}
            <span className="font-script inline-block px-1 text-[1.42em] leading-none font-normal text-[#F0CA63]">
              corazón
            </span>{" "}
            se recuerda siempre.&rdquo;
          </blockquote>

          {/* Logotipo sobre fondo blanco limpio para máximo contraste sobre #160213 */}
          {FOOTER_LOGO_URL && !logoFailed && (
            <div
              ref={logoWrapRef}
              className="mx-auto my-9 inline-flex items-center justify-center rounded-2xl border border-[#F0CA63]/65 bg-white px-7 py-4 shadow-[0_14px_40px_rgba(240,202,99,0.16)]"
            >
              <Image
                src={FOOTER_LOGO_URL}
                alt="Fiorella Giannotto — Community Manager"
                width={FOOTER_LOGO_SIZE.width}
                height={FOOTER_LOGO_SIZE.height}
                onError={() => setLogoFailed(true)}
                className="h-auto w-40 object-contain md:w-52"
              />
            </div>
          )}

          {/* Barra inferior de navegación rápida y créditos */}
          <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs text-white/60 lg:flex-row">
            <nav
              aria-label="Navegación rápida de pie de página"
              className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 lg:justify-start"
            >
              {FOOTER_CONTENT.quickLinks.map((link, idx) => (
                <React.Fragment key={link.target}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.target, 0)}
                    data-cursor="active"
                    className="inline-flex min-h-[44px] items-center px-1 tracking-[0.12em] text-white/70 uppercase transition-colors duration-200 hover:text-[#F0CA63]"
                  >
                    {link.label}
                  </button>
                  {idx < FOOTER_CONTENT.quickLinks.length - 1 && (
                    <span aria-hidden="true" className="text-[#F0CA63]/45">
                      •
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <button
                type="button"
                onClick={() => scrollTo(0, 0)}
                data-cursor="active"
                className="group/top inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#F0CA63] uppercase transition-all duration-200 hover:border-[#F0CA63] hover:bg-[#F0CA63]/10"
              >
                <span>{FOOTER_CONTENT.backToTopLabel}</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover/top:-translate-y-0.5" />
              </button>

              <p className="text-[11px] tracking-[0.12em] text-white/50">
                © {new Date().getFullYear()} {FOOTER_CONTENT.copyrightName}.
                Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
