import type { Metadata, Viewport } from "next";
import { Instrument_Serif } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { LogIn } from "lucide-react";

import { SITE_NAME, instagramHref, whatsappHref } from "@/lib/site";

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} | Alquiler` },
  description: `Alquiler de ${SITE_NAME} en Sierra de la Ventana. Consultá disponibilidad, precios y condiciones por WhatsApp.`,
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

// Still frame shown while the video loads (and instead of it for visitors
// who prefer reduced motion).
const HERO_POSTER = "/losgirasoles-2026-12-08-10-13-49.webp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// lucide dropped its brand icons, so the social glyphs are inlined like this.
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Full-bleed video in landscape and a separate media panel in portrait.
export default function LandingPage() {
  const instagramUrl = instagramHref();

  return (
    <main className="relative isolate flex min-h-dvh w-full flex-col overflow-hidden bg-zinc-950 text-white portrait:grid portrait:min-h-[max(100dvh,36rem)] portrait:grid-rows-2">
      <div className="absolute inset-0 portrait:relative portrait:order-last portrait:overflow-hidden">
        <Image
          src={HERO_POSTER}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <video
          src="/hero.mp4"
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/50 to-black/75 portrait:hidden"
        />
      </div>

      <div className="relative flex flex-1 flex-col portrait:bg-[#17241b]">
        <div className="relative z-10 flex justify-end px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-[max(1.5rem,env(safe-area-inset-top))]">
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-black/40 px-5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-white"
          >
            <LogIn aria-hidden="true" className="size-4" />
            Iniciar sesión
          </Link>
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-7 px-5 py-8 text-center sm:px-8 sm:pb-20 portrait:gap-4 portrait:pt-2 portrait:pb-5">
          <div className="flex flex-col items-center gap-4 sm:gap-5 portrait:gap-2.5">
            <p className="text-xs font-semibold tracking-[0.28em] text-[#fff5dd] uppercase sm:text-sm">
              Alquiler temporario
            </p>
            <div className="flex flex-col items-center gap-1.5 sm:gap-2">
              <h1
                className={`${displayFont.className} text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.9] tracking-tight text-balance text-[#fff9ed] drop-shadow-[0_3px_24px_rgba(0,0,0,0.55)] portrait:text-[clamp(2.75rem,10vw,5rem)]`}
              >
                {SITE_NAME}
              </h1>
              <p className="text-xl leading-tight font-semibold text-[#fff5dd] sm:text-3xl">
                Sierra de la Ventana
              </p>
            </div>
            <p className="max-w-sm text-base leading-relaxed font-medium text-balance text-white/95 sm:text-lg portrait:text-sm">
              Consultá disponibilidad, precios y condiciones para tu estadía.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 portrait:gap-2">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#d7f2bf] px-6 text-base font-semibold text-[#17321e] shadow-lg shadow-black/25 transition-colors hover:bg-[#e7f9d7] focus-visible:outline-white portrait:min-h-11"
            >
              <WhatsAppIcon className="size-5" />
              Consultar por WhatsApp
            </a>
            {instagramUrl !== null && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/40 bg-black/40 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-white portrait:min-h-11"
              >
                <InstagramIcon className="size-4" />
                Seguinos en Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
