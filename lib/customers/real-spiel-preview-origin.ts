const isBrandedPreview = process.env.VERCEL_ENV === "preview"
  && process.env.VERCEL_GIT_COMMIT_REF === "codex/real-spiel-branded-preview";
const deploymentHost = process.env.VERCEL_URL ?? "";

// A project-level rewrite retains the customer-facing host. Serve this build's
// assets from its own immutable deployment instead of the older shared build.
export const realSpielPreviewOrigin = isBrandedPreview
  && /^red-spectrum-website-factory-[a-z0-9]+-naserwps-projects\.vercel\.app$/.test(deploymentHost)
  ? `https://${deploymentHost}`
  : "";

export function realSpielPreviewAsset(path: string) {
  return realSpielPreviewOrigin + path;
}
