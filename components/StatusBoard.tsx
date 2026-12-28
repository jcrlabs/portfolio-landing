export interface ServiceStatus {
  id: string
  name: string
  host: string
  accent: string
  online: boolean
  latencyMs: number | null
}

export function StatusDot({ online, className = "" }: { online: boolean; className?: string }) {
  return (
    <span
      className={`inline-block w-1.5 h-1.5 rounded-full ${online ? "dot-live text-signal bg-signal" : "bg-faint"} ${className}`}
      aria-hidden
    />
  )
}

export function StatusBoard({ statuses }: { statuses: ServiceStatus[] }) {
  const online = statuses.filter((s) => s.online).length

  return (
    <div className="rounded-2xl border border-line bg-ink-1/80 backdrop-blur-sm overflow-hidden shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Production</span>
        <span className="font-mono text-[11px] text-muted">
          <span className={online === statuses.length ? "text-signal" : "text-paper"}>{online}</span>/{statuses.length} up
        </span>
      </div>

      <ul className="divide-y divide-line">
        {statuses.map((s) => (
          <li key={s.id}>
            <a
              href={`https://${s.host}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-5 py-4 hover:bg-ink-2 transition-colors"
            >
              <span
                className="w-8 h-8 rounded-lg grid place-items-center shrink-0 border"
                style={{ borderColor: `${s.accent}40`, backgroundColor: `${s.accent}14` }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.accent }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-paper">{s.name}</span>
                <span className="block font-mono text-[11px] text-faint truncate group-hover:text-muted transition-colors">
                  {s.host}
                </span>
              </span>
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted tabular-nums">
                {s.online && s.latencyMs !== null && <span>{s.latencyMs} ms</span>}
                <StatusDot online={s.online} />
                <span className={s.online ? "text-signal" : "text-faint"}>{s.online ? "live" : "down"}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="px-5 py-3 border-t border-line font-mono text-[10.5px] text-faint flex items-center justify-between">
        <span>via portfolio-api /healthz</span>
        <span>refreshed every 60 s</span>
      </div>
    </div>
  )
}
