import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Work } from "@/components/Work"
import { Platform } from "@/components/Platform"
import { About } from "@/components/About"
import { Footer } from "@/components/Footer"
import { GATEWAY, PROJECTS } from "@/lib/projects"
import type { ServiceStatus } from "@/components/StatusBoard"

export const revalidate = 60

interface GatewayHealth {
  backends?: { name: string; status: string; latency_ms: number }[]
}

// The gateway's /healthz probes every backend in one call and reports latency
async function fetchStatuses(): Promise<ServiceStatus[]> {
  let health: GatewayHealth = {}
  try {
    const res = await fetch(`${GATEWAY}/healthz`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    })
    health = await res.json()
  } catch {
    // Gateway unreachable: every project is reported as offline
  }

  return PROJECTS.map((p) => {
    const b = health.backends?.find((x) => x.name === p.id)
    return {
      id: p.id,
      name: p.name,
      host: p.url.replace("https://", ""),
      accent: p.accent,
      online: b?.status === "ok",
      latencyMs: b?.latency_ms ?? null,
    }
  })
}

export default async function Home() {
  const statuses = await fetchStatuses()

  return (
    <div className="grain relative overflow-x-clip">
      <Nav />
      <main>
        <Hero statuses={statuses} />
        <Work projects={PROJECTS} statuses={statuses} />
        <Platform />
        <About />
      </main>
      <Footer />
    </div>
  )
}
