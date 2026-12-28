"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { motion, useScroll } from "framer-motion"

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#platform", label: "Platform" },
  { href: "#about", label: "About" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 24))
  }, [scrollY])

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6"
    >
      <div
        className={`mx-auto max-w-6xl flex items-center justify-between h-12 pl-3 pr-1.5 rounded-full border transition-all duration-300 ${
          scrolled ? "border-line bg-ink/75 backdrop-blur-xl shadow-[0_8px_30px_rgb(0_0_0/0.35)]" : "border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <img src="/icon.svg" alt="" width={24} height={24} className="rounded-md shrink-0" />
          <span className="text-sm font-medium text-paper truncate">Jonathan Caamaño</span>
          <span className="font-mono text-[11px] text-faint hidden sm:inline">/ jcrlabs</span>
        </Link>

        <nav className="flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden sm:inline-flex px-3 py-1.5 text-[13px] text-muted hover:text-paper rounded-full hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:jonathanriveiro30@gmail.com"
            className="ml-1 inline-flex items-center h-9 px-4 text-[13px] font-medium rounded-full bg-paper text-ink hover:bg-white transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
