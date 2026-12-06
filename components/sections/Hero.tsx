import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Entrance animations are CSS-driven (.animate-hero-rise) so the h1 — the
 * page LCP element — paints at first render instead of waiting for client
 * hydration. Timings mirror the previous framer-motion choreography. */
export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-20">
      {/* Background: light cream with subtle gradient */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #F5F2EC 0%, #EDEFE8 40%, #F0F4EE 70%, #F5F2EC 100%)" }} />

      {/* Organic blob — top-right corner */}
      <div
        className="blob-1 absolute -top-[15%] -right-[15%] h-[420px] w-[420px] animate-mesh"
        style={{ background: "rgba(168, 197, 176, 0.30)" }}
      />

      {/* Organic blob — bottom-left corner */}
      <div
        className="blob-2 absolute -bottom-[10%] -left-[10%] h-[420px] w-[420px] animate-mesh"
        style={{ background: "rgba(181, 207, 168, 0.28)", animationDelay: "4s" }}
      />

      {/* Organic blob — desktop only, mid-left */}
      <div
        className="blob-3 absolute top-[55%] -left-[4%] h-[320px] w-[480px] animate-mesh max-md:hidden"
        style={{ background: "rgba(200, 218, 184, 0.24)", animationDelay: "8s" }}
      />

      {/* Bottom fade to background */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">

        {/* Eyebrow label */}
        <p
          className="mb-5 text-xs font-semibold tracking-[0.2em] uppercase text-accent animate-hero-rise"
          style={{
            fontFamily: "var(--font-dm-sans)",
            ["--rise-distance" as string]: "16px",
            ["--rise-duration" as string]: "0.5s",
          }}
        >
          Building Digital Solutions Since 2019
        </p>

        {/* Heading */}
        <h1
          className="font-display font-bold text-text leading-[1.12] text-[32px] md:text-[clamp(2.4rem,6vw,4.25rem)] animate-hero-rise"
          style={{ ["--rise-distance" as string]: "32px" }}
        >
          We Build Digital Experiences That{" "}
          <em className="text-accent" style={{ fontStyle: "italic" }}>
            Move Businesses Forward
          </em>
        </h1>

        <p
          className="mt-6 text-base md:text-lg text-text-secondary max-w-xl leading-relaxed animate-hero-rise"
          style={{
            ["--rise-distance" as string]: "20px",
            ["--rise-duration" as string]: "0.6s",
            ["--rise-delay" as string]: "0.25s",
          }}
        >
          Optimax Studio delivers professional websites, custom web
          applications and business-focused digital solutions — with
          experience spanning 250+ websites and 8+ large-scale applications.
        </p>

        {/* CTAs */}
        <div
          className="mt-8 flex flex-col sm:flex-row items-center gap-4 animate-hero-rise"
          style={{
            ["--rise-distance" as string]: "20px",
            ["--rise-duration" as string]: "0.6s",
            ["--rise-delay" as string]: "0.4s",
          }}
        >
          <Link
            href="/contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-accent-hover hover:shadow-lg hover:-translate-y-0.5"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-accent/30 bg-white/70 px-7 py-3.5 text-sm font-medium text-accent backdrop-blur-sm transition-all hover:bg-white hover:border-accent"
          >
            Explore Our Services
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-hero-rise"
        style={{
          ["--rise-distance" as string]: "0px",
          ["--rise-duration" as string]: "0.5s",
          ["--rise-delay" as string]: "1.2s",
        }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted/40 flex items-start justify-center pt-2 animate-bob">
          <div className="w-1.5 h-1.5 rounded-full bg-muted/60" />
        </div>
      </div>
    </section>
  );
}
