const STACK = [
  { category: "Languages", items: ["Go", "TypeScript", "Python", "Bash"] },
  { category: "Backend", items: ["Gin", "NestJS", "REST", "gRPC", "WebSockets"] },
  { category: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "MinIO"] },
  { category: "Platform", items: ["Kubernetes", "Docker", "Helm", "ArgoCD", "Terraform"] },
]

const LINKS = [
  { label: "GitHub", value: "jonathanCaamano", href: "https://github.com/jonathanCaamano" },
  { label: "LinkedIn", value: "jonathancaamaño", href: "https://www.linkedin.com/in/jonathancaama%C3%B1o" },
  { label: "Email", value: "jonathanriveiro30@gmail.com", href: "mailto:jonathanriveiro30@gmail.com" },
]

export function About() {
  return (
    <section id="about" className="border-t border-line scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint mb-4">About</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] text-paper leading-tight">
            Backend first, but I care about{" "}
            <span className="font-serif italic font-normal">the whole path</span> from commit to customer.
          </h2>
          <p className="mt-6 text-[15px] text-muted leading-relaxed max-w-lg">
            I enjoy turning a small business&apos;s messy process into a tool they rely on: modelling the data
            properly, keeping it secure and making sure it&apos;s still up at 3 a.m. Open to backend and
            platform roles.
          </p>

          <ul className="mt-10 border-t border-line">
            {LINKS.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint w-20">{l.label}</span>
                  <span className="flex-1 text-sm text-paper truncate group-hover:text-white">{l.value}</span>
                  <span className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-signal" aria-hidden>
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint mb-6">Toolbox</p>
          <dl className="space-y-6">
            {STACK.map((g) => (
              <div key={g.category} className="grid grid-cols-[96px_1fr] gap-4 items-baseline">
                <dt className="font-mono text-[11px] text-faint">{g.category}</dt>
                <dd className="text-[15px] text-paper/90 leading-relaxed">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
