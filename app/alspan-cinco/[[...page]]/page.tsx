import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { headers } from "next/headers";
import { alspanCanonical, alspanCanonicalRoot, alspanIndexable, alspanSeoTitles } from "@/lib/customers/alspan-seo";
import { AlspanWebsite } from "@/components/customers/alspan-website";
import { alspanPages, alspanTitles, alspanDescriptions, alspanListings, type AlspanPage } from "@/lib/customers/alspan";

type Props = { params: Promise<{ page?: string[] }>; searchParams: Promise<{ category?: string; property?: string }> };
function resolve(segments: string[] = []) {
  if (segments.length === 2 && segments[0] === "properties") {
    const listing = alspanListings.find(p => p.reference === segments[1]);
    return listing ? { page: "properties" as const, listing } : null;
  }
  const page = segments[0] ?? "home";
  return segments.length <= 1 && alspanPages.includes(page as AlspanPage) ? { page: page as AlspanPage, listing: undefined } : null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page: segments } = await params;
  const resolved = resolve(segments); if (!resolved) return {};
  const title = `${resolved.listing?.title ?? alspanSeoTitles[resolved.page]} | ALSPAN-CINCO LLC`;
  const description = resolved.listing?.description ?? alspanDescriptions[resolved.page];
  const canonical = alspanCanonical(resolved.listing ? `properties/${resolved.listing.reference}` : resolved.page);
  const index = alspanIndexable((await headers()).get("host") || "");
  const social = "/customers/alspan-cinco/brand/restored/og.png";
  return { metadataBase: new URL(alspanCanonicalRoot), title: { absolute: title }, description, alternates: { canonical }, robots: { index, follow: index }, icons: { icon: "/customers/alspan-cinco/brand/restored/favicon.svg", apple: "/customers/alspan-cinco/brand/restored/app-icon.png" }, openGraph: { title, description, url: canonical, type: "website", siteName: "ALSPAN-CINCO LLC", images: [{ url: social, width: 1200, height: 630, alt: "ALSPAN-CINCO LLC — Residential focus. A considered perspective." }] }, twitter: { card: "summary_large_image", title, description, images: [social] } };
}
export default async function Page({ params, searchParams }: Props) {
  const segments = (await params).page;
  if (segments?.length === 1 && ["about-us", "contact-us"].includes(segments[0])) permanentRedirect(`/alspan-cinco/${segments[0] === "about-us" ? "about" : "contact"}`);
  const resolved = resolve(segments); if (!resolved) notFound();
  const query = await searchParams;
  const category = query.category === "property" ? "Property inquiry" : query.category === "management" ? "Investment / management" : "General inquiry";
  const reference = typeof query.property === "string" ? query.property.slice(0,100) : "";
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${alspanCanonicalRoot}#organization`, name: "ALSPAN-CINCO LLC", description: "Residential rental property acquisition and management with a stated focus on one-to-four-family units.", url: alspanCanonicalRoot, logo: new URL("/customers/alspan-cinco/brand/restored/original-style.png",alspanCanonicalRoot).href },
    { "@type": "WebPage", "@id": alspanCanonical(resolved.page), name: alspanSeoTitles[resolved.page], description: alspanDescriptions[resolved.page], isPartOf: { "@id": `${alspanCanonicalRoot}#website` } },
    { "@type": "WebSite", "@id": `${alspanCanonicalRoot}#website`, name: "ALSPAN-CINCO LLC", url: alspanCanonicalRoot },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: alspanCanonicalRoot }, ...(resolved.page !== "home" ? [{ "@type": "ListItem", position: 2, name: alspanTitles[resolved.page], item: alspanCanonical(resolved.page) }] : [])] },
  ] };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<","\\u003c") }}/><AlspanWebsite {...resolved} category={category} reference={reference}/></>;
}
