"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { HERO } from "@/lib/data/real-estate-content";
import { useEnquiry } from "./EnquiryContext";

/* Entrance animations are CSS-driven (.animate-hero-rise) so the h1 — the
 * page LCP element — paints at first render instead of waiting for client
 * hydration. Timings mirror the previous framer-motion choreography. */
export function HeroSection() {
  const { openModal } = useEnquiry();

  return (
    <section className="relative overflow-hidden px-4 pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Background: light cream with subtle gradient — same as site hero */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #F5F2EC 0%, #EDEFE8 40%, #F0F4EE 70%, #F5F2EC 100%)",
        }}
      />
      <div
        className="blob-1 absolute -top-[15%] -right-[15%] h-[420px] w-[420px] animate-mesh"
        style={{ background: "rgba(168, 197, 176, 0.30)" }}
      />
      <div
        className="blob-2 absolute -bottom-[10%] -left-[10%] h-[420px] w-[420px] animate-mesh"
        style={{ background: "rgba(181, 207, 168, 0.28)", animationDelay: "4s" }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <p
              className="mb-5 text-xs font-semibold tracking-[0.2em] uppercase text-accent animate-hero-rise"
              style={{
                ["--rise-distance" as string]: "16px",
                ["--rise-duration" as string]: "0.5s",
              }}
            >
              {HERO.eyebrow}
            </p>

            <h1
              className="font-display font-bold text-text leading-[1.12] text-[32px] md:text-[clamp(2.2rem,4.5vw,3.6rem)] animate-hero-rise"
              style={{ ["--rise-distance" as string]: "32px" }}
            >
              {HERO.titleA}{" "}
              <em className="text-accent" style={{ fontStyle: "italic" }}>
                {HERO.titleAccent}
              </em>
            </h1>

            <p
              className="mt-5 text-base md:text-lg text-text-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed animate-hero-rise"
              style={{
                ["--rise-distance" as string]: "20px",
                ["--rise-duration" as string]: "0.6s",
                ["--rise-delay" as string]: "0.25s",
              }}
            >
              {HERO.description}
            </p>

            <div
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-highlight-light border border-highlight/40 px-4 py-1.5 animate-hero-rise"
              style={{
                ["--rise-distance" as string]: "20px",
                ["--rise-duration" as string]: "0.6s",
                ["--rise-delay" as string]: "0.35s",
              }}
            >
              <span className="text-sm font-semibold text-[#8a6116]">{HERO.priceLabel}</span>
            </div>

            <ul
              className="mt-6 space-y-2.5 max-w-md mx-auto lg:mx-0 text-left animate-hero-rise"
              style={{
                ["--rise-distance" as string]: "20px",
                ["--rise-duration" as string]: "0.6s",
                ["--rise-delay" as string]: "0.45s",
              }}
            >
              {HERO.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-text-secondary">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                  {b}
                </li>
              ))}
            </ul>

            <div
              className="mt-8 flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-4 animate-hero-rise"
              style={{
                ["--rise-distance" as string]: "20px",
                ["--rise-duration" as string]: "0.6s",
                ["--rise-delay" as string]: "0.55s",
              }}
            >
              <button
                onClick={() => openModal(undefined, "hero")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-accent-hover hover:shadow-lg hover:-translate-y-0.5"
              >
                {HERO.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#portfolio"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-accent/30 bg-white/70 px-7 py-3.5 text-sm font-medium text-accent backdrop-blur-sm transition-all hover:bg-white hover:border-accent"
              >
                {HERO.secondaryCta}
              </a>
            </div>
          </div>

          {/* Visual — browser + phone mockups */}
          <div
            className="relative mx-auto w-full max-w-lg lg:max-w-none animate-hero-rise"
            style={{
              ["--rise-distance" as string]: "32px",
              ["--rise-delay" as string]: "0.3s",
            }}
          >
            <div className="relative">
              {/* Desktop browser mockup */}
              <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-xl">
                <div className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e8a8a0]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e8d48a]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a8c5a0]" />
                  <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-muted border border-border-light">
                    your-real-estate-website.in
                  </span>
                </div>
                <Image
                  src="/industries/real-estate-2.jpg"
                  alt="Real estate website design preview — property listings with map search"
                  width={1200}
                  height={800}
                  className="w-full h-auto"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Floating phone mockup */}
              <div className="absolute -bottom-8 -right-3 sm:-right-6 w-[34%] max-w-[180px] animate-float">
                <div className="overflow-hidden rounded-[1.4rem] border-[6px] border-[#1a3c2e] bg-white shadow-2xl">
                  <Image
                    src="/industries/real-estate-3.jpg"
                    alt="Real estate website mobile design preview"
                    width={400}
                    height={800}
                    className="w-full h-[280px] object-cover object-top"
                    sizes="180px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
