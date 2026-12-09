import { NextResponse } from "next/server"
import { getPlatformConfig } from "@/lib/config"

// /favicon.ico sert le logo configure dans Parametres (09/12/2026) : les moteurs de recherche
// prennent l'avatar de la SERP dans /favicon.ico ou dans une icone a URL explorable, jamais dans
// une data: URI. Avant, un fichier statique (logo du socle) etait servi quel que soit le logo du
// site. Sans logo configure : icone par defaut du socle.
export const dynamic = "force-dynamic"

const DEFAULT_ICON = "/default-favicon.ico"

export async function GET(request: Request) {
  let logo: string | null = null
  try {
    logo = (await getPlatformConfig()).logo
  } catch {
    logo = null
  }

  const headers = { "Cache-Control": "public, max-age=3600, s-maxage=3600" }

  const dataUri = logo?.match(/^data:([^;,]+)(;base64)?,([\s\S]*)$/)
  if (dataUri) {
    const [, mime, isBase64, payload] = dataUri
    const body = isBase64 ? Buffer.from(payload, "base64") : Buffer.from(decodeURIComponent(payload))
    return new NextResponse(body, { headers: { ...headers, "Content-Type": mime } })
  }

  if (logo && /^(https?:)?\/\//.test(logo)) {
    return NextResponse.redirect(new URL(logo, request.url), { status: 302, headers })
  }
  if (logo && logo.startsWith("/") && !logo.startsWith("/favicon.ico")) {
    return NextResponse.redirect(new URL(logo, request.url), { status: 302, headers })
  }
  return NextResponse.redirect(new URL(DEFAULT_ICON, request.url), { status: 302, headers })
}
