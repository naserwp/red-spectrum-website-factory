import type { MetadataRoute } from "next";
import { alspanPages, alspanListings } from "@/lib/customers/alspan";
import { alspanCanonical } from "@/lib/customers/alspan-seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...alspanPages.filter(p=>p!=="services").map(p=>({url:alspanCanonical(p)})),...alspanListings.map(p=>({url:alspanCanonical(`properties/${p.reference}`)}))];
}
