"use client";

import { useCallback, useRef } from "react";
import { FAQ } from "@/components/sections/FAQ";
import { realEstateFaqs } from "@/lib/data/real-estate-faqs";
import { trackEvent } from "@/lib/analytics";

/**
 * Campaign FAQ — reuses the existing FAQ accordion component and
 * adds a faq_expand analytics event via click delegation.
 */
export function CampaignFaqSection() {
  const lastFired = useRef(0);

  const handleExpand = useCallback((e: React.MouseEvent) => {
    const button = (e.target as HTMLElement).closest("button[aria-expanded]");
    if (!button) return;
    /* Debounce — both open and close fire; only record expands. */
    if (button.getAttribute("aria-expanded") === "true") return;
    const now = Date.now();
    if (now - lastFired.current < 400) return;
    lastFired.current = now;
    trackEvent("faq_expand", { question: button.textContent?.slice(0, 80) ?? "" });
  }, []);

  return (
    <div id="faqs" className="scroll-mt-24" onClick={handleExpand}>
      <FAQ items={realEstateFaqs} />
    </div>
  );
}
