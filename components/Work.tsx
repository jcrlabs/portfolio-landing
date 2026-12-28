"use client"

import { useEffect, useRef, useState } from "react"
import type { MouseEvent } from "react"
import { motion, useInView } from "framer-motion"
import type { Project } from "@/lib/projects"
import { StatusDot, type ServiceStatus } from "./StatusBoard"

// Desktop viewport rendered inside the preview, then scaled down to fit
const FRAME_W = 1280
const FRAME_H = 820

function LivePreview({ project }: { project: Project }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const inView = useInView(boxRef, { once: true, margin: "200px" })
  const [scale, setScale] = useState(0.5)
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState<string | null>(null)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / FRAME_W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Resolve the iframe URL once visible, logging into a read-only demo when the app offers one
  useEffect(() => {
    if (!inView) return
    let cancelled = false
    async function resolve() {
      let url = project.url
      if (project.demoApi) {
        try {
          const res = await fetch(project.demoApi, { cache: "no-store" })
          if (res.ok) {
            const { token } = (await res.json()) as { token?: string }
            if (token) url = `${project.url}?demo_token=${token}`
          }
        } catch {
          // Without a demo token the preview shows the public login page
        }
      }
      if (!cancelled) setSrc(url)
    }
    resolve()
    return () => { cancelled = true }
  }, [inView, project.url, project.demoApi])

  return (
    <div className="rounded-xl border border-line bg-ink overflow-hidden">
      <div className="flex items-center gap-2 px-3.5 h-9 border-b border-line bg-ink-1">
        <span className="flex gap-1.5" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-line-2" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-2" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-2" />
        </span>
        <span className="mx-auto font-mono text-[11px] text-faint truncate px-3 py-0.5 rounded-md bg-ink-2">
          {project.url.replace("https://", "")}
        </span>
        <span className="w-[46px]" aria-hidden />
      </div>

      <div ref={boxRef} className="relative w-full overflow-hidden" style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}>
        {!loaded && <div className="absolute inset-0 skeleton" />}
        {src && (
          <iframe
            src={src}
            title={`${project.name} live preview`}
            loading="lazy"
            tabIndex={-1}
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms"
            className={`absolute top-0 left-0 origin-top-left border-0 pointer-events-none transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}
          />
        )}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name}`}
          className="group/open absolute inset-0 grid place-items-center bg-ink/0 hover:bg-ink/40 transition-colors"
        >
          <span className="opacity-0 group-hover/open:opacity-100 translate-y-1 group-hover/open:translate-y-0 transition-all duration-300 h-10 px-5 rounded-full bg-paper text-ink text-sm font-medium inline-flex items-center gap-2">
            Open live app <span aria-hidden>↗</span>
          </span>
        </a>
      </div>
    </div>
  )
}

function ProjectRow({ project, status, flip }: { project: Project; status?: ServiceStatus; flip: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { once: true, margin: "-80px" })

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 32 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ "--accent": project.accent } as React.CSSProperties}
      className="spotlight rounded-3xl border border-line bg-ink-1/60 p-5 sm:p-8 lg:p-10 hover:border-line-2 transition-colors"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-3 mb-8">
            <img src={project.logo} alt="" width={40} height={40} className="w-10 h-10 rounded-xl" />
            <span className="font-mono text-[11px] text-faint">{project.index}</span>
            <span className="h-px flex-1 bg-line" />
            {status && (
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
                <StatusDot online={status.online} />
                {status.online ? "in production" : "offline"}
              </span>
            )}
          </div>

          <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-paper">{project.name}</h3>
          <p className="mt-3 font-serif italic text-xl sm:text-2xl leading-snug" style={{ color: project.accent }}>
            {project.tagline}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[14px] text-paper/85 leading-snug">
                <span className="mt-[7px] w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: project.accent }} />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {project.stack.map((t) => (
              <span key={t} className="font-mono text-[11px] text-muted px-2.5 py-1 rounded-full border border-line">
                {t}
              </span>
            ))}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto group inline-flex items-center gap-1.5 text-sm text-paper hover:text-white"
            >
              Visit
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
          <LivePreview project={project} />
        </div>
      </div>
    </motion.article>
  )
}

export function Work({ projects, statuses }: { projects: Project[]; statuses: ServiceStatus[] }) {
  return (
    <section id="work" className="max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 scroll-mt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint mb-4">Selected work</p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-paper">
            Real clients, <span className="font-serif italic font-normal">real traffic.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-muted leading-relaxed">
          Both run 24/7 on the same cluster, deployed from a git tag in under five minutes.
        </p>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} status={statuses.find((s) => s.id === p.id)} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
