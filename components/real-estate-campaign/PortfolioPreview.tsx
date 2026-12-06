"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/lib/data/real-estate-portfolio";

interface PortfolioPreviewProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function PortfolioPreview({ project, onClose }: PortfolioPreviewProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot preview`}
        >
          <button
            aria-label="Close preview"
            onClick={onClose}
            className="absolute inset-0 bg-[#1a2e1e]/70 backdrop-blur-sm cursor-default"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-surface shadow-xl"
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-border text-muted transition-colors hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 border-b border-border bg-surface-alt px-4 py-3 pr-14">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e8a8a0]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e8d48a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#a8c5a0]" />
              {project.websiteUrl && (
                <span className="ml-2 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-muted border border-border-light">
                  {project.websiteUrl}
                </span>
              )}
            </div>

            <div className="relative bg-surface-alt">
              <Image
                src={project.desktopImage}
                alt={project.imageAlt}
                width={1536}
                height={1024}
                className="w-full h-auto"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-border p-5">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-text font-display">{project.title}</h3>
                <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                  {project.description}
                </p>
              </div>
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-hover"
                >
                  View Live Website
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
