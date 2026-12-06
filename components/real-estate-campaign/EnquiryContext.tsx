"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CONSULTATION_OPTION } from "@/lib/data/real-estate-pricing";
import { trackEvent } from "@/lib/analytics";

interface EnquiryContextValue {
  modalOpen: boolean;
  /** Package pre-selected in the enquiry form ("not-sure" when unspecified). */
  packageId: string;
  /** Where the enquiry was triggered from (hero, pricing-card, sticky-cta…). */
  ctaSource: string;
  openModal: (packageId?: string, ctaSource?: string) => void;
  closeModal: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [packageId, setPackageId] = useState<string>(CONSULTATION_OPTION.id);
  const [ctaSource, setCtaSource] = useState("");

  const openModal = useCallback((pkg?: string, source?: string) => {
    setPackageId(pkg ?? CONSULTATION_OPTION.id);
    setCtaSource(source ?? "unknown");
    setModalOpen(true);
    trackEvent("enquiry_modal_open", { package: pkg ?? CONSULTATION_OPTION.id, cta_source: source ?? "unknown" });
    if (pkg) trackEvent("package_selected", { package: pkg, cta_source: source ?? "unknown" });
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const value = useMemo(
    () => ({ modalOpen, packageId, ctaSource, openModal, closeModal }),
    [modalOpen, packageId, ctaSource, openModal, closeModal]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}
