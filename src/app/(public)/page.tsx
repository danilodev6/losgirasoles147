import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogIn } from "lucide-react";

import { SITE_NAME, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Casa Ventana | Alquiler",
  description:
    "Alquiler de Casa Ventana. Consultá disponibilidad, precios y condiciones por WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

// Still frame shown while the video loads (and instead of it for visitors
// who prefer reduced motion).
const HERO_POSTER = "/casa-ventana-2026-12-08-10-13-49.webp";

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

// Public one-screen landing: full-bleed looping video, no scrolling, a
// discreet login link for the owner and the WhatsApp call to action.
export default function LandingPage() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-zinc-950 text-white">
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
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/65"
      />

      <div className="absolute inset-x-0 top-0 flex justify-end p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6 sm:pt-[max(1.5rem,env(safe-area-inset-top))]">
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-black/25 px-5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/15"
        >
          <LogIn aria-hidden="true" className="size-4" />
          Iniciar sesión
        </Link>
      </div>

      <div className="relative flex h-full flex-col items-center justify-center gap-7 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-[0.35em] text-white/75 uppercase">
            Alquiler
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-6xl">
            {SITE_NAME}
          </h1>
        </div>

        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 text-lg font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] hover:bg-[#1ebe5b] active:scale-100"
        >
          <WhatsAppIcon className="size-6" />
          Contactarme
        </a>

        <p className="text-sm text-white/70">
          Disponibilidad, precios y condiciones
        </p>
      </div>
    </main>
  );
}
