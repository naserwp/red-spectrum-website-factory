import type { AlspanPage } from "./alspan";

// Activate only as part of a separately approved final-domain cutover.
const domainApproved = process.env.ALSPAN_APPROVED_DOMAIN_CUTOVER === "true";
export const alspanCanonicalRoot = domainApproved ? "https://alspan-cinco.com" : "https://preview.redspectrum.ai/alspan-cinco";
export const alspanSeoTitles: Record<AlspanPage,string> = {
  home: "Residential Real Estate Investment & Management",
  about: "About Our Residential Property Focus",
  properties: "Residential Properties & Property Inquiries",
  approach: "Residential Acquisition & Management Approach",
  services: "Residential Acquisition & Management Approach",
  faq: "Property & Business Inquiry FAQs",
  contact: "Contact & Residential Property Inquiries",
  privacy: "Privacy Notice — Review Draft",
  terms: "Website Terms & Property Information Disclaimer",
  gallery: "Residential Architecture & Interior Image Journal",
};
export function alspanCanonical(page: string) { return alspanCanonicalRoot + (page === "home" ? "" : "/" + (page === "services" ? "approach" : page)); }
// Previews stay noindex even if final-domain canonical preparation is enabled.
export function alspanIndexable(host: string) { return domainApproved && ["alspan-cinco.com","www.alspan-cinco.com"].includes(host.split(":")[0]); }
