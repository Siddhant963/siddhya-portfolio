'use client'
import { useState, useEffect } from 'react'

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Products', href: '#products' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]   = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const handleLink = () => setOpen(false)

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/10 transition-shadow duration-300 ${
        scrolled ? 'shadow-2xl' : ''
      }`}
    >
      <div className="flex justify-between items-center max-w-site mx-auto px-gutter py-4">
        {/* Logo */}
        <a href="#home" aria-label="Siddhya Technology — Home" className="inline-flex items-center">
          <img src="/screen.png" alt="Siddhya Technology" className="h-9 w-auto brightness-0 invert" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 items-center text-sm font-bold">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`transition-colors ${
                active === l.href.slice(1)
                  ? 'nav-active'
                  : 'text-on-surface-variant hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 bg-electric-blue text-white px-5 py-2.5 rounded-full font-bold text-sm hover:brightness-110 active:scale-95 transition-all"
          >
            Get Free Consultation
          </a>
          {/* Hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`w-6 h-0.5 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-4 px-gutter pb-6 md:hidden bg-surface-navy border-t border-white/10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleLink}
              className="block py-2 text-on-surface-variant hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLink}
            className="mt-2 inline-flex items-center gap-2 bg-electric-blue text-white px-6 py-3 rounded-full font-bold text-sm"
          >
            Get Free Consultation
          </a>
        </div>
      )}
    </nav>
  )
}
