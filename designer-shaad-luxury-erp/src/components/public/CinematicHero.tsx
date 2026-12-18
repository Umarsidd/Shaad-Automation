"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { Volume2, VolumeX, ArrowRight, Calendar } from "lucide-react";

const HERO_POSTER =
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1920&q=85";

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

export function CinematicHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMobile = useMediaQuery("(max-width: 767px)");

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const showVideo = !reducedMotion && !isMobile && !videoFailed;

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#291820]">
      {/* Poster / Fallback Luxury Showroom Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
        style={{ backgroundImage: `url(${HERO_POSTER})` }}
        aria-hidden="true"
      />

      {/* Non-blocking cinematic background video for desktop when motion is allowed */}
      {showVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_POSTER}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {/* Replace /media/showroom-couture.mp4 with client's licensed showroom shoot */}
          <source src="/media/showroom-couture.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark Wine & Burgundy Translucent Overlay for Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#291820]/75 via-[#50101F]/55 to-[#291820]/90"
        aria-hidden="true"
      />

      {/* Subtle Champagne Gold Frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C29A58]/25 rounded-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C29A58]/50 bg-[#291820]/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C29A58] backdrop-blur-sm">
          Lucknow • Bespoke Bridal &amp; Groom Couture
        </p>

        <h1 className="font-luxury text-5xl font-semibold tracking-[0.1em] text-[#F8F3EA] sm:text-7xl lg:text-8xl">
          DESIGNER SHAAD
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base font-light tracking-wide text-[#F8F3EA]/90 sm:text-xl">
          Crafted for Your Most Beautiful Moments
        </p>

        <p className="mx-auto mt-3 max-w-xl text-sm text-[#E5D9C5]/80">
          Hand-embroidered bridal lehengas, royal zardozi sherwanis, and master
          tailoring crafted in warm golden heritage.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#bridal"
            className="inline-flex items-center gap-2 rounded-full bg-[#C29A58] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#291820] shadow-lg transition-all hover:bg-[#d4ad6b]"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="#appointment"
            className="inline-flex items-center gap-2 rounded-full border border-[#F8F3EA]/60 bg-[#50101F]/70 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-[#F8F3EA] backdrop-blur-sm transition-all hover:border-[#C29A58] hover:bg-[#50101F]"
          >
            <Calendar className="h-4 w-4 text-[#C29A58]" />
            Book an Appointment
          </Link>
        </div>
      </div>

      {showVideo && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute showroom video" : "Mute showroom video"}
          className="absolute bottom-8 right-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C29A58]/50 bg-[#291820]/70 text-[#F8F3EA] backdrop-blur-sm transition hover:bg-[#50101F]"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-[#C29A58]" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#C29A58]" />
          )}
        </button>
      )}
    </section>
  );
}
