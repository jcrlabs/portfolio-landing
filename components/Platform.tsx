"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const PIPELINE = [
  { step: "git tag", detail: "v0.4.8" },
  { step: "GitHub Actions", detail: "lint · test · build" },
  { step: "GHCR", detail: "signed image" },
  { step: "ArgoCD", detail: "sync from git" },
  { step: "k3s", detail: "rolling update" },
]

const PILLARS = [
  {
    title: "Observability",
    body: "Prometheus scrapes every service, Grafana dashboards per app and logs shipped to Loki with Promtail.",
    tags: ["Prometheus", "Grafana", "Loki"],
  },
  {
    title: "Security",
    body: "TLS everywhere with cert-manager, secrets encrypted in git with Sealed Secrets, rate limits on every auth route.",
    tags: ["cert-manager", "Sealed Secrets", "RS256 JWT"],
  },
  {
    title: "Infrastructure as code",
    body: "The whole cluster lives in one repo: Ansible for the node, Helm charts per app and ArgoCD app-of-apps on top.",
    tags: ["Ansible", "Helm", "Kustomize"],
  },
]

export function Platform() {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="platform" ref={ref} className="relative border-t border-line scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint mb-4">Where it runs</p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-paper">
            One homelab, <span className="font-serif italic font-normal">run like a cloud.</span>
          </h2>
          <p className="mt-5 text-[15px] text-muted leading-relaxed">
            No managed platform behind these apps. A single k3s node at home, operated the way I&apos;d
            run a production environment at work.
          </p>
        </div>

        {/* GitOps pipeline */}
        <div className="rounded-3xl border border-line bg-ink-1/60 p-5 sm:p-8 mb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint mb-6">Release path</p>
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-0">
            {PIPELINE.map((p, i) => (
              <motion.li
                key={p.step}
                initial={{ opacity: 0, y: 10 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className="relative flex sm:flex-col items-center sm:items-start gap-4 sm:gap-3"
              >
                <span className="flex items-center sm:w-full">
                  <span
                    className={`w-9 h-9 shrink-0 rounded-full grid place-items-center font-mono text-[11px] border ${
                      i === PIPELINE.length - 1 ? "border-signal/50 text-signal bg-signal/10" : "border-line-2 text-muted bg-ink"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {i < PIPELINE.length - 1 && (
                    <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-line-2 to-line mx-2" aria-hidden />
                  )}
                </span>
                <span className="sm:pr-4">
                  <span className="block text-sm text-paper whitespace-nowrap">{p.step}</span>
                  <span className="block font-mono text-[11px] text-faint mt-0.5 whitespace-nowrap">{p.detail}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              className="rounded-3xl border border-line bg-ink-1/60 p-6 sm:p-7 flex flex-col hover:border-line-2 transition-colors"
            >
              <h3 className="text-lg font-medium text-paper tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-3 text-[14px] text-muted leading-relaxed flex-1">{p.body}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[10.5px] text-faint px-2 py-0.5 rounded-full border border-line">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
