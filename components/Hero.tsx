"use client"

import { motion } from "framer-motion"
import { StatusBoard, type ServiceStatus } from "./StatusBoard"

const ease = [0.16, 1, 0.3, 1] as const

const TICKER = [
  "Go", "Kubernetes", "PostgreSQL", "ArgoCD", "React", "Helm", "Prometheus",
  "Grafana", "Loki", "GitHub Actions", "Sealed Secrets", "cert-manager", "MinIO", "Next.js",
]

export function Hero({ statuses }: { statuses: ServiceStatus[] }) {
  const online = statuses.filter((s) => s.online).length

  return (
    <section className="relative pt-32 sm:pt-40">
      <div aria-hidden className="absolute inset-0 hero-grid pointer-events-none" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-signal/[0.06] blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted mb-8"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full dot-live text-signal bg-signal" />
              {online} apps live · self-hosted k3s
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="text-[clamp(2.75rem,8vw,5.75rem)] font-semibold tracking-[-0.045em] leading-[0.95] text-paper"
            >
              I build software
              <br />
              that{" "}
              <span className="font-serif italic font-normal tracking-[-0.02em] text-signal">lives</span>{" "}
              in
              <br />
              production.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="mt-8 max-w-lg text-[17px] leading-relaxed text-muted"
            >
              I&apos;m Jonathan, a backend engineer from Galicia. I write the services in Go,
              ship them through GitOps and run them on my own Kubernetes cluster —
              for real businesses that use them every day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 h-11 px-5 rounded-full bg-paper text-ink text-sm font-medium hover:bg-white transition-colors"
              >
                See the work
                <span className="transition-transform group-hover:translate-y-0.5" aria-hidden>↓</span>
              </a>
              <a
                href="mailto:jonathanriveiro30@gmail.com"
                className="inline-flex items-center h-11 px-5 rounded-full border border-line-2 text-sm text-paper hover:border-muted transition-colors"
              >
                Get in touch
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="lg:col-span-5"
          >
            <StatusBoard statuses={statuses} />
          </motion.div>
        </div>
      </div>

      {/* Tech ticker */}
      <div className="relative mt-24 sm:mt-32 border-y border-line py-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max gap-12 font-mono text-[13px] text-faint">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap">
              {t}
              <span className="text-line-2" aria-hidden>/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
