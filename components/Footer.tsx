export function Footer() {
  return (
    <footer className="border-t border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-8">
        <a
          href="mailto:jonathanriveiro30@gmail.com"
          className="group block text-[clamp(2.5rem,9vw,7rem)] font-semibold tracking-[-0.05em] leading-none text-paper"
        >
          Let&apos;s build{" "}
          <span className="font-serif italic font-normal text-muted group-hover:text-signal transition-colors">something</span>
          <span className="inline-block ml-3 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" aria-hidden>
            ↗
          </span>
        </a>

        <div className="mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] text-faint">
          <span>© {new Date().getFullYear()} Jonathan Caamaño Riveiro · jcrlabs.net</span>
          <span>Next.js on k3s · deployed by ArgoCD</span>
        </div>
      </div>
    </footer>
  )
}
