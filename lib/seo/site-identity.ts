import { createHash } from "crypto"
import { headers } from "next/headers"

// Identite du site pour le SEO (09/12/2026). Deux defauts constates sur une instance cliente :
// - l'URL du site enregistree valait https://neosaas.com (valeur par defaut du formulaire
//   Parametres, enregistree telle quelle) : JSON-LD Organization/WebSite et hreflang pointaient
//   vers neosaas.com ;
// - le logo est stocke en data: URI : <link rel="icon"> en data: (non explore par les moteurs,
//   qui se rabattent sur /favicon.ico, le logo du socle) et JSON-LD logo "https://site/data:...".

/** URL publique du site : reglage SEO, sinon NEXT_PUBLIC_APP_URL, sinon l'hote de la requete. */
export async function resolveSiteBaseUrl(configured?: string | null): Promise<string> {
  const fromConfig = (configured || "").trim()
  if (fromConfig) return fromConfig.replace(/\/$/, "")
  const fromEnv = (process.env.NEXT_PUBLIC_APP_URL || "").trim()
  if (fromEnv) return fromEnv.replace(/\/$/, "")
  try {
    const h = await headers()
    const host = h.get("x-forwarded-host") || h.get("host")
    if (!host) return ""
    const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https")
    return `${proto}://${host}`
  } catch {
    return ""
  }
}

/** URL explorable de l'icone du site, versionnee sur le logo pour que les caches suivent un changement. */
export function siteIconPath(logo?: string | null): string {
  if (!logo) return "/favicon.ico"
  return `/favicon.ico?v=${createHash("sha1").update(logo).digest("hex").slice(0, 10)}`
}
