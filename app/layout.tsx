import type React from "react"
import Script from "next/script"
import { headers } from "next/headers"

import { ThemeProvider } from "@/components/common/theme-provider"
import { DynamicThemeProvider } from "@/components/common/dynamic-theme-provider"
import { BackToTop } from "@/components/common/back-to-top"
import { RouteOverlayCleanup } from "@/components/common/route-overlay-cleanup"
import { Toaster } from "@/components/ui/sonner"
import { ConfirmProvider } from "@/hooks/use-confirm"
import "@/styles/globals.css"

import { GeistSans } from 'geist/font/sans'
import { themeFontVariables } from "@/lib/theme/fonts"
import { getPlatformConfig } from "@/lib/config"
import { getThemeConfig } from "@/app/actions/theme-config"
import { generateThemeCSS } from "@/lib/theme/generate-css"
import { getGoogleFontsLinkHref } from "@/lib/theme/font-source"
import { JsonLd } from "@/components/seo/json-ld"
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/structured-data"
import { resolveSiteBaseUrl, siteIconPath } from "@/lib/seo/site-identity"
import { PlatformConfigProvider } from "@/contexts/platform-config-context"

export async function generateMetadata() {
  try {
    const config = await getPlatformConfig()
    const seo = config.seoSettings || {}
    const baseUrl = await resolveSiteBaseUrl(seo.baseUrl)

    return {
      title: {
        default: config.siteName,
        template: seo.titleTemplate || `%s | ${config.siteName}`,
      },
      description: seo.description || `${config.siteName} provides all the tools you need to build, launch, and scale your SaaS business.`,
      // Icone a URL explorable (route app/favicon.ico) : une data: URI n'est pas reprise par les
      // moteurs, qui affichaient alors le /favicon.ico statique du socle dans la SERP (09/12/2026).
      icons: { icon: siteIconPath(config.logo), apple: siteIconPath(config.logo) },
      // Without this, relative OG image URLs resolve against localhost in
      // some contexts instead of the real domain — never set before now.
      metadataBase: baseUrl ? new URL(baseUrl) : undefined,
      openGraph: {
        title: seo.ogTitle || config.siteName,
        description: seo.ogDescription || seo.description,
        images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
        url: baseUrl || undefined,
        siteName: config.siteName,
      },
      twitter: {
        card: 'summary_large_image',
        title: seo.ogTitle || config.siteName,
        description: seo.ogDescription || seo.description,
        images: seo.ogImage ? [seo.ogImage] : undefined,
      }
    }
  } catch (error) {
    // Fallback metadata if config fails to load
    return {
      title: {
        default: 'NeoSaaS',
        template: '%s | NeoSaaS',
      },
      description: 'NeoSaaS provides all the tools you need to build, launch, and scale your SaaS business.',
    }
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const config = await getPlatformConfig()
  const themeConfig = await getThemeConfig()
  const googleFontsHref = getGoogleFontsLinkHref(themeConfig.headingFontSource, themeConfig.bodyFontSource)
  // Set by proxy.ts from the actual /fr or /en URL segment — this layout
  // sits above the [locale] route so it can't read params.locale directly.
  const locale = (await headers()).get("x-locale") || "fr"
  const seo = config.seoSettings || {}
  // Logo du JSON-LD : URL absolue de l'icone servie, jamais la data: URI stockee (qui donnait
  // "https://site/data:image/..."), 09/12/2026.
  const baseUrl = await resolveSiteBaseUrl(seo.baseUrl)
  const identity = { siteName: config.siteName, baseUrl, logo: config.logo ? siteIconPath(config.logo) : null }

  return (
    <html lang={locale} suppressHydrationWarning className={`${GeistSans.variable} ${themeFontVariables}`}>
      <head>
        {googleFontsHref && <link rel="stylesheet" href={googleFontsHref} />}
        <style dangerouslySetInnerHTML={{ __html: generateThemeCSS(themeConfig) }} />
        {/* Sitewide identity — one Organization + WebSite block, present on
            every page. Per-page schema (BlogPosting/Article/Product) is
            added by the pages that render that content, not here. */}
        {identity.baseUrl && (
          <>
            <JsonLd data={buildOrganizationJsonLd(identity)} />
            <JsonLd data={buildWebSiteJsonLd(identity)} />
          </>
        )}
      </head>
      <body className="font-sans">
        {config.customHeaderCode && (
          <div dangerouslySetInnerHTML={{ __html: config.customHeaderCode }} />
        )}
        {config.gtmCode && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${config.gtmCode}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <DynamicThemeProvider theme={themeConfig}>
            <PlatformConfigProvider config={config}>
              <ConfirmProvider>
                <RouteOverlayCleanup />
                {children}
                <BackToTop />
                <Toaster />
              </ConfirmProvider>
            </PlatformConfigProvider>
          </DynamicThemeProvider>
        </ThemeProvider>

        {config.customFooterCode && (
          <div dangerouslySetInnerHTML={{ __html: config.customFooterCode }} />
        )}

        {config.gtmCode && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${config.gtmCode}');
            `}
          </Script>
        )}
      </body>
    </html>
  )
}
