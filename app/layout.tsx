import type { Metadata, Viewport } from "next"
import "./globals.css"

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
}

export const metadata: Metadata = {
  title: "Jonathan Caamaño — jcrlabs",
  description: "Backend engineer. I build software that runs in production on my own Kubernetes cluster.",
  metadataBase: new URL("https://home.jcrlabs.net"),
  openGraph: {
    title: "Jonathan Caamaño — jcrlabs",
    description: "Backend engineer · Go · Kubernetes · GitOps",
    url: "https://home.jcrlabs.net",
    siteName: "jcrlabs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jonathan Caamaño — jcrlabs",
    description: "Backend engineer · Go · Kubernetes · GitOps",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
