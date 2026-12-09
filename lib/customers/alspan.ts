import { z } from "zod";
import inventory from "@/customers/alspan-cinco/image-inventory.json";

export const alspanRoot = "/alspan-cinco";
export const alspanAgentId = "agent_1792096291_-VoURnRmnE9UpY0ePFcqzQ";
export const alspanImages = inventory;
export const alspanPages = ["home", "about", "properties", "approach", "faq", "contact", "privacy", "terms", "gallery", "services"] as const;
export type AlspanPage = typeof alspanPages[number];
export const alspanFaqs = [
  ["What is ALSPAN-CINCO’s focus?", "ALSPAN-CINCO LLC’s stated purpose is to acquire one-to-four-family-unit residential rental properties for management."],
  ["Are there properties available now?", "No verified listings are currently published here. Please send a property inquiry to ask about a particular property or your interests. Availability must be confirmed directly."],
  ["How do I make a property inquiry?", "Choose Property inquiry on the contact form. Include a property reference if you have one, your question and your preferred contact method. An inquiry is not a reservation or an application."],
  ["Where can I find rental prices and requirements?", "Rent, deposits, fees and eligibility requirements are property-specific and are not confirmed on this website. Request current information before making arrangements."],
  ["Can I discuss acquisition or management?", "Choose Investment / management on the inquiry form and briefly describe your question. Specific scope and suitability require a conversation with the company."],
  ["When should I expect a response?", "A response-time commitment and business hours have not been confirmed. Please provide an accurate contact method. Do not use this form for emergencies."],
  ["Are the photographs ALSPAN-CINCO properties?", "The photography is editorial inspiration. It does not depict verified company inventory, completed investments or an affiliated team."],
  ["Does an inquiry commit me to anything?", "No. Sending an inquiry does not create a tenancy, management agreement, investment arrangement, reservation or approval."],
] as const;

export const alspanListingSchema = z.object({
  reference: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1), description: z.string().min(1),
  type: z.enum(["Single-family", "Two-to-four-family"]),
  status: z.enum(["Available", "Under review", "Unavailable"]),
  location: z.string().min(1), features: z.array(z.string().min(1)),
  photos: z.array(z.object({ src: z.string().startsWith("/customers/alspan-cinco/"), alt: z.string().min(1), width: z.number().positive(), height: z.number().positive() })).min(1),
  source: z.string().min(1), verifiedAt: z.string().datetime(), publicationApproved: z.literal(true),
}).strict();
export type AlspanListing = z.infer<typeof alspanListingSchema>;
// No legacy/demo properties qualify. Publish only independently supplied,
// source-verified records with explicit property-publication approval.
export const alspanListings: AlspanListing[] = z.array(alspanListingSchema).parse([]);
export const alspanTitles: Record<AlspanPage, string> = {
  home: "Thoughtful Real Estate. Lasting Possibilities.", about: "A considered perspective on residential real estate.",
  properties: "Find your next possibility.", approach: "Look closely. Think long term.", faq: "A little clarity goes a long way.",
  contact: "Every possibility starts with a conversation.", privacy: "Your information, handled with care.", terms: "Website information & terms.",
  gallery: "Spaces that inspire.", services: "Look closely. Think long term.",
};
export const alspanDescriptions: Record<AlspanPage, string> = {
  home: "Explore ALSPAN-CINCO LLC’s approach to residential real estate investment and property management.",
  about: "Learn about ALSPAN-CINCO LLC’s stated focus on acquiring one-to-four-family-unit rental properties for management.",
  properties: "Explore residential property categories and request information. Only verified, approved property listings are published.",
  approach: "A considered perspective on residential rental property acquisition and management, with clarity at every step.",
  faq: "Answers to common questions about ALSPAN-CINCO, residential property information and submitting an inquiry.",
  contact: "Send a general, property or investment and management inquiry to ALSPAN-CINCO LLC.",
  privacy: "Review-stage notice describing inquiry processing, database storage, business email notifications and optional Myndy AI chat.",
  terms: "Information about editorial imagery, unconfirmed property details and the limits of this ALSPAN-CINCO review website.",
  gallery: "An editorial collection of residential architecture and interiors. These images are not ALSPAN-CINCO property listings.",
  services: "Explore ALSPAN-CINCO’s residential acquisition and property management approach.",
};
