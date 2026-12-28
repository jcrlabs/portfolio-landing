export interface Project {
  id: string
  index: string
  name: string
  tagline: string
  description: string
  highlights: string[]
  url: string
  logo: string
  stack: string[]
  // Accent colour used for the card glow, dot and links
  accent: string
  // Optional endpoint returning { token } for a read-only demo session in the preview
  demoApi?: string
}

// GATEWAY_URL is injected per environment via Helm values → K8s env var
// Falls back to prod for local development
export const GATEWAY = process.env.GATEWAY_URL ?? "https://portfolio-api.jcrlabs.net"

const INVENTORY_API = process.env.NEXT_PUBLIC_INVENTORY_API_URL ?? "https://invent-back.jcrlabs.net"

export const PROJECTS: Project[] = [
  {
    id: "inventory",
    index: "01",
    name: "Electroteca",
    tagline: "Repair-shop management for an electronics workshop.",
    description:
      "Tracks every device from intake to pickup: customers, repair tickets, parts, photos and live stats. Used daily by a real workshop.",
    highlights: [
      "JWT auth with role-based access per employee",
      "Image uploads to MinIO with signed URLs",
      "Search by contact, status and device across thousands of tickets",
    ],
    url: "https://electroteca.jcrlabs.net",
    logo: "/electroteca-logo.svg",
    stack: ["Go", "React", "PostgreSQL", "MinIO"],
    accent: "#f5a524",
    demoApi: `${INVENTORY_API}/api/v1/auth/demo`,
  },
  {
    id: "barber",
    index: "02",
    name: "Edgar Barber",
    tagline: "Online booking for a neighbourhood barbershop.",
    description:
      "Customers pick a service, a barber and a free slot; the shop gets notified instantly and runs its agenda from an admin panel.",
    highlights: [
      "Double bookings made impossible with a Postgres exclusion constraint",
      "Google sign-in with PKCE and rotating refresh tokens",
      "Telegram and email reminders, installable as a PWA",
    ],
    url: "https://edgarbarber.jcrlabs.net",
    logo: "/edgar-barber-logo.svg",
    stack: ["Go", "Gin", "React", "PostgreSQL"],
    accent: "#c9a36a",
  },
]
