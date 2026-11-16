import type { PageKey } from "@/types";

/** Canonical production origin. Update this single constant if the domain changes. */
export const SITE_URL = "https://www.georgealdriving.co.ke";

/** Real URL path for every PageKey so each page has a shareable, crawlable URL. */
export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  about: "/about",
  "driving-courses": "/driving-courses",
  "computer-courses": "/computer-courses",
  branches: "/branches",
  contact: "/contact",
  terms: "/terms-and-conditions",
  pledge: "/road-safety-pledge",
};

interface PageMeta {
  title: string;
  description: string;
}

const BASE_TITLE = "Georgeal Driving School";

const PAGE_SEO: Record<PageKey, PageMeta> = {
  home: {
    title: "Georgeal Driving School Kenya | NTSA Certified Driving & Computer Courses in Nairobi",
    description:
      "Georgeal Driving School offers NTSA-certified Class B, C, D and motorcycle driving lessons plus computer courses across 15+ Nairobi branches. Patient instructors, dual-control cars and flexible M-Pesa installments.",
  },
  about: {
    title: `About Us | ${BASE_TITLE}`,
    description:
      "NTSA-accredited since 2009, Georgeal Driving School trains safe, confident drivers across Nairobi with patient instructors and a modern dual-control fleet.",
  },
  "driving-courses": {
    title: `Driving Courses & Fees (Class A, B, C, D) | ${BASE_TITLE}`,
    description:
      "NTSA-certified driving courses from motorcycle (Class A) to PSV (Class D) with clear fees, M-Pesa lipa polepole installments and end-to-end licence support.",
  },
  "computer-courses": {
    title: `Computer Courses & Packages | ${BASE_TITLE}`,
    description:
      "Practical computer courses in Nairobi: MS Office, graphic design, databases and a driving + computer career combo, with flexible payment plans.",
  },
  branches: {
    title: `Branches Across Nairobi & Beyond | ${BASE_TITLE}`,
    description:
      "Find a Georgeal Driving School branch near you - Donholm, Buruburu, Kayole, Umoja, Pipeline, CBD, Kasarani, Thika and more, with local contacts and hours.",
  },
  contact: {
    title: `Contact Us | ${BASE_TITLE}`,
    description:
      "Call, WhatsApp or visit Georgeal Driving School at Dune Plaza, Kangundo Road, Nairobi. Enquiries answered during office hours, Mon - Sun.",
  },
  terms: {
    title: `Terms & Conditions | ${BASE_TITLE}`,
    description:
      "Terms and conditions for enrolment, payments, refunds and training at Georgeal Driving School.",
  },
  pledge: {
    title: `Road Safety Pledge | ${BASE_TITLE}`,
    description:
      "Join the Kenyan road safety pledge with Georgeal Driving School - commit to safe, courteous and responsible driving on Nairobi roads.",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Syncs title, meta description and canonical/OG/Twitter tags for the active page. */
export function setPageSeo(page: PageKey) {
  const meta = PAGE_SEO[page];
  const url = `${SITE_URL}${PAGE_PATHS[page]}`;
  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", url);
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertMeta("name", "twitter:url", url);
  upsertCanonical(url);
}

/** Maps the current history path to a PageKey (falls back to home). */
export function resolvePageFromLocation(): PageKey {
  let path = window.location.pathname.replace(/\/+$/, "") || "/";

  // GitHub Pages SPA fallback (public/404.html) hands us the original path here.
  const stored = sessionStorage.getItem("spa_redirect_path");
  if (stored) {
    sessionStorage.removeItem("spa_redirect_path");
    path = stored.split("?")[0].replace(/\/+$/, "") || "/";
    window.history.replaceState({}, "", stored);
  }

  const match = (Object.entries(PAGE_PATHS) as [PageKey, string][]).find(
    ([, p]) => p !== "/" && p === path,
  );
  return match?.[0] ?? "home";
}
