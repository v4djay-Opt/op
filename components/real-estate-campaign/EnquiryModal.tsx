"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEnquiry } from "./EnquiryContext";
import { EnquiryForm } from "./EnquiryForm";
import { packageLabel } from "@/lib/data/real-estate-pricing";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function EnquiryModal() {
  const { modalOpen, packageId, ctaSource, closeModal } = useEnquiry();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  /* Lock body scroll + restore focus on close */
  useEffect(() => {
    if (!modalOpen) return;
    previousFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();
    return () => {
      document.body.style.overflow = "";
      previousFocus.current?.focus();
    };
  }, [modalOpen]);

  /* Escape + focus trap */
  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, closeModal]);

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Real estate website enquiry"
        >
          {/* Backdrop */}
          <button
            aria-label="Close enquiry form"
            onClick={closeModal}
            className="absolute inset-0 bg-[#1a2e1e]/60 backdrop-blur-sm cursor-default"
          />

          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xl"
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-surface-alt hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block text-[11px] font-semibold uppercase tracking-[2px] text-accent">
              Free Consultation
            </span>
            <h2 className="mt-2 text-2xl font-bold text-text font-display leading-tight">
              Get Your Real Estate Website Quote
            </h2>
            {packageId !== "not-sure" && (
              <p className="mt-1.5 text-sm text-text-secondary">
                Selected package:{" "}
                <span className="font-semibold text-accent">{packageLabel(packageId)}</span>
              </p>
            )}

            <div className="mt-6">
              <EnquiryForm packageId={packageId} ctaSource={ctaSource} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
