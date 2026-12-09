"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { alspanImages } from "@/lib/customers/alspan";

export function AlspanMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const elements = document.querySelectorAll<HTMLElement>(".ac-site main section:not(.ac-hero), .ac-site .ac-category, .ac-site .ac-steps article");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("ac-in-view"); observer.unobserve(entry.target); }
    }), { threshold: 0.05 });
    elements.forEach(el => { el.classList.add("ac-reveal"); observer.observe(el); });
    const revealAll = () => { if (media.matches) elements.forEach(el => el.classList.add("ac-in-view")); };
    media.addEventListener("change", revealAll);
    return () => { observer.disconnect(); media.removeEventListener("change", revealAll); elements.forEach(el => el.classList.remove("ac-reveal", "ac-in-view")); };
  }, []);
  return null;
}

export function BrandCircles({ decorative = true }: { decorative?: boolean }) {
  return <span className="ac-brand-circles" aria-hidden={decorative || undefined} aria-label={decorative ? undefined : "Teal, purple and silver"}><i/><i/><i/></span>;
}

type GalleryPhoto = { src: string; alt: string; width: number; height: number; source?: string };
export function AlspanGallery({ photos = alspanImages, editorial = true }: { photos?: GalleryPhoto[]; editorial?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const modal = dialog.current;
    if (!modal?.open) modal?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  function close() { dialog.current?.close(); setSelected(null); trigger.current?.focus(); }
  function move(direction: number) { setSelected(index => index === null ? null : (index + direction + photos.length) % photos.length); }
  const current = selected === null ? null : photos[selected];
  return <><div className="ac-journal">{photos.map((photo,index) => <figure key={photo.src}><button type="button" className="ac-gallery-open" aria-label={`Enlarge image ${index + 1}: ${photo.alt}`} onClick={event => { trigger.current = event.currentTarget; setSelected(index); }}><Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(max-width:700px) 50vw, 33vw"/><span aria-hidden="true">↗</span></button><figcaption>{photo.alt.replace(" (editorial photograph)", "")}{photo.source && <a href={photo.source} target="_blank" rel="noreferrer">Photo source ↗</a>}</figcaption></figure>)}</div><dialog className="ac-lightbox" ref={dialog} aria-label={editorial ? "Editorial residential image gallery" : "Verified property photo gallery"} onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }} onKeyDown={event => { if(event.key === "ArrowRight") { event.preventDefault(); move(1); } if(event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}>
    {current && <div className="ac-lightbox-content"><button type="button" className="ac-lightbox-close" onClick={close} autoFocus>Close ×</button><Image key={current.src} src={current.src} width={current.width} height={current.height} alt={current.alt} sizes="95vw"/><div className="ac-lightbox-controls"><button type="button" onClick={()=>move(-1)} aria-label="Previous image">←</button><p aria-live="polite">{(selected ?? 0)+1} / {photos.length} · {editorial ? "Editorial image · Not a listing" : "Property photograph"}</p><button type="button" onClick={()=>move(1)} aria-label="Next image">→</button></div></div>}
  </dialog></>;
}

const categories = [
  { name: "Single-family", image: 0, title: "Room for everyday life.", description: "An individual residence, considered in the context of its condition, setting and long-term use." },
  { name: "Two-to-four-family", image: 7, title: "A smaller multifamily perspective.", description: "Two-to-four-unit residences sit within ALSPAN-CINCO’s stated residential acquisition focus." },
  { name: "Interiors", image: 14, title: "The details within.", description: "Light, layout and usable space are useful starting points for a property conversation." },
  { name: "Single-family", image: 2, title: "A welcoming arrival.", description: "Porches, entrances and outdoor space offer another perspective on everyday residential life. Editorial inspiration only." },
  { name: "Single-family", image: 3, title: "Character in the details.", description: "Explore the relationship between a home's exterior, its proportions and its setting. This photograph is not a property offering." },
  { name: "Interiors", image: 18, title: "Space to make your own.", description: "Consider how natural light and a room's layout support day-to-day living. Ask directly about any specific property requirements." },
];
export function AlspanEditorialExplorer() {
  const [filter,setFilter]=useState("All perspectives");
  const shown=categories.filter(c=>filter==="All perspectives"||filter===c.name);
  return <div className="ac-editorial-explorer"><div className="ac-filter-pills" role="group" aria-label="Explore residential categories">{["All perspectives",...new Set(categories.map(c=>c.name))].map(name=><button key={name} type="button" aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}</div><p className="ac-editorial-label" role="status">{shown.length} editorial {shown.length===1?"perspective":"perspectives"} · Illustrative imagery, not available properties</p><div className="ac-category-grid">{shown.map(c=>{const photo=alspanImages[c.image];return <article className="ac-editorial-card" key={c.title}><div className="ac-card-image"><Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(max-width:700px) 100vw, 33vw"/><span>{c.name}</span></div><div><h3>{c.title}</h3><p>{c.description}</p><Link className="ac-underlink" href="/alspan-cinco/contact?category=property">Ask a property question ↗</Link></div></article>;})}</div></div>;
}
