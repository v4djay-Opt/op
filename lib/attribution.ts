"use client";

/**
 * Campaign attribution capture for paid-traffic landing pages.
 *
 * Reads UTM parameters, Google click id (gclid) and Meta click id (fbclid)
 * from the landing URL once, then persists them in sessionStorage so the
 * values survive in-page navigation and are attached to enquiry submissions.
 *
 * No cookies, no cross-session tracking, no extra databases.
 */

export interface Attribution {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  gclid: string;
  fbclid: string;
  landingPage: string;
  referrer: string;
}

const STORAGE_KEY = "optimax_realestate_attr";

const EMPTY: Attribution = {
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmContent: "",
  utmTerm: "",
  gclid: "",
  fbclid: "",
  landingPage: "",
  referrer: "",
};

function readStored(): Attribution {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<Attribution>) };
  } catch {
    return { ...EMPTY };
  }
}

/**
 * Capture attribution from the current URL. First-touch wins: values already
 * stored for the session are kept when the current URL has no parameter.
 */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return { ...EMPTY };
  const stored = readStored();
  const params = new URLSearchParams(window.location.search);

  const merged: Attribution = {
    utmSource: params.get("utm_source") || stored.utmSource,
    utmMedium: params.get("utm_medium") || stored.utmMedium,
    utmCampaign: params.get("utm_campaign") || stored.utmCampaign,
    utmContent: params.get("utm_content") || stored.utmContent,
    utmTerm: params.get("utm_term") || stored.utmTerm,
    gclid: params.get("gclid") || stored.gclid,
    fbclid: params.get("fbclid") || stored.fbclid,
    landingPage: stored.landingPage || window.location.href,
    referrer: stored.referrer || document.referrer || "",
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    /* storage may be unavailable in private mode */
  }
  return merged;
}

/** Current session attribution (empty object on the server). */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return { ...EMPTY };
  return readStored();
}
