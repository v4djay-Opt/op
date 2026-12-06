"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2 } from "lucide-react";
import { BUSINESS_TYPES } from "@/lib/data/real-estate-content";
import { PACKAGE_OPTIONS } from "@/lib/data/real-estate-pricing";
import { getAttribution } from "@/lib/attribution";
import { trackEvent, trackLeadConversion } from "@/lib/analytics";

interface EnquiryFormProps {
  /** Pre-selected package id (see PACKAGE_OPTIONS). */
  packageId?: string;
  /** Where this form was opened from — sent with the enquiry + analytics. */
  ctaSource?: string;
}

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors";
const labelCls = "block text-sm font-medium text-text mb-1.5";

export function EnquiryForm({ packageId = "not-sure", ctaSource = "form-section" }: EnquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    businessName: "",
    businessType: "",
    package: packageId,
    email: "",
    city: "",
    existingWebsite: "",
    requirements: "",
    site_url: "", // honeypot — must stay empty
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const startedRef = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleFirstFocus = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("lead_form_start", { package: form.package, cta_source: ctaSource });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/real-estate-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          businessName: form.businessName,
          businessType: form.businessType,
          package: form.package,
          email: form.email,
          city: form.city,
          existingWebsite: form.existingWebsite,
          requirements: form.requirements,
          site_url: form.site_url,
          attribution: { ...getAttribution(), ctaSource },
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        trackLeadConversion(form.package);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Failed to send. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-accent/20 bg-accent-light/40 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 text-xl font-bold text-text font-display">Enquiry Received</h3>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          Thank you! Our team will call you back shortly to discuss your
          real estate website.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" onFocus={handleFirstFocus}>
      {/* Honeypot — invisible to humans */}
      <input
        type="text"
        name="site_url"
        value={form.site_url}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="re-name" className={labelCls}>
            Full Name <span className="text-accent">*</span>
          </label>
          <input
            id="re-name"
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className={inputCls}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="re-phone" className={labelCls}>
            Mobile Number <span className="text-accent">*</span>
          </label>
          <input
            id="re-phone"
            name="phone"
            type="tel"
            required
            maxLength={15}
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+\-\s]{10,15}"
            title="Enter a valid 10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            className={inputCls}
            placeholder="+91 99999 99999"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="re-business" className={labelCls}>
            Business Name <span className="text-accent">*</span>
          </label>
          <input
            id="re-business"
            name="businessName"
            type="text"
            required
            maxLength={120}
            autoComplete="organization"
            value={form.businessName}
            onChange={handleChange}
            className={inputCls}
            placeholder="Your company or brand"
          />
        </div>
        <div>
          <label htmlFor="re-businessType" className={labelCls}>
            Business Type <span className="text-accent">*</span>
          </label>
          <select
            id="re-businessType"
            name="businessType"
            required
            value={form.businessType}
            onChange={handleChange}
            className={`${inputCls} appearance-none`}
          >
            <option value="">Select business type</option>
            {BUSINESS_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="re-package" className={labelCls}>
          Preferred Package <span className="text-accent">*</span>
        </label>
        <select
          id="re-package"
          name="package"
          required
          value={form.package}
          onChange={handleChange}
          className={`${inputCls} appearance-none`}
        >
          {PACKAGE_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="re-email" className={labelCls}>
            Email Address <span className="text-muted font-normal">(optional)</span>
          </label>
          <input
            id="re-email"
            name="email"
            type="email"
            maxLength={120}
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className={inputCls}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="re-city" className={labelCls}>
            City <span className="text-muted font-normal">(optional)</span>
          </label>
          <input
            id="re-city"
            name="city"
            type="text"
            maxLength={80}
            autoComplete="address-level2"
            value={form.city}
            onChange={handleChange}
            className={inputCls}
            placeholder="Your city"
          />
        </div>
      </div>

      <div>
        <label htmlFor="re-website" className={labelCls}>
          Existing Website <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          id="re-website"
          name="existingWebsite"
          type="text"
          maxLength={300}
          inputMode="url"
          value={form.existingWebsite}
          onChange={handleChange}
          className={inputCls}
          placeholder="https://yourwebsite.com"
        />
      </div>

      <div>
        <label htmlFor="re-requirements" className={labelCls}>
          Additional Requirements <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="re-requirements"
          name="requirements"
          rows={3}
          maxLength={2000}
          value={form.requirements}
          onChange={handleChange}
          className={`${inputCls} resize-none`}
          placeholder="Tell us about your properties, projects or anything specific you need..."
        />
      </div>

      {status === "error" && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500" role="alert">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Get Free Website Consultation"}
        <Send className="h-5 w-5" />
      </button>

      <p className="text-xs text-muted leading-relaxed">
        By submitting this form you agree to our{" "}
        <Link href="/privacy-policy" className="text-accent underline">
          Privacy Policy
        </Link>
        . We only use your details to respond to your enquiry.
      </p>
    </form>
  );
}
