// components/navbar.js
'use client'

/**
 * Production-grade Navbar for Next.js + React + TailwindCSS
 * - Drop-in: components/navbar.js
 * - Tech: Next.js (app router), React, TailwindCSS (JIT/arbitrary values allowed)
 * - No external runtime deps (no clsx/prop-types). Small, readable, maintainable.
 *
 * EDITABLE CONFIG SECTION (top of file) — change these values to tune look/behavior.
 * Keep everything else intact unless you know what you're doing.
 */
const NAVBAR_CONFIG = {
  // --- visual tokens (easy to edit) ---
  cssVars: {
    '--cta-color': '#08a396ff', // primary CTA color (magenta/purple). Change to any hex.
    '--cta-color-2': '#14c3b5ff', // second stop for CTA gradient
    '--glass-light': 'rgba(255,255,255,0.06)', // translucency when page is light
    '--glass-dark': 'rgba(6,6,10,0.48)', // translucency when page is dark (image uses dark)
    '--border-light': 'rgba(255,255,255,0.06)',
    '--border-dark': 'rgba(0,0,0,0.08)',
    '--nav-height': '76px',
    '--nav-max': '1280px',
    '--nav-blur': '40px',
    '--nav-elevation': '0 6px 24px rgba(2,6,23,0.45)',
    '--font-stack': `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
  },

  // --- behavior ---
  sticky: true, // whether navbar should visually change on scroll
  stickyThreshold: 24, // px scrolled before applying sticky styles
  contrastMode: 'auto', // 'auto' | 'light' | 'dark'  (auto reads #hero[data-bg])
  mobileBreakpoint: 1024, // px

  // --- content ---
  logoText: 'FOF', // placeholder text logo (replace with <Image/> or inline SVG in prod)
  links: [
    { label: 'Our Fellows', href: '#fellows' },
    { label: 'Hire From Us', href: '#hire' },
  ],
  applyHref: '#apply',
}

/* ============================
   Implementation (do not edit)
   ============================ */
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export default function Navbar({ configOverrides = {} }) {
  // merge shallow (allow override of cssVars or other top-level fields)
  const cfg = {
    ...NAVBAR_CONFIG,
    ...configOverrides,
    cssVars: { ...NAVBAR_CONFIG.cssVars, ...(configOverrides.cssVars || {}) },
  }

  // apply CSS variables to header inline style (scoped)
  const headerVars = {
    ...cfg.cssVars,
    // ensure derived variables exist
    '--nav-height': cfg.cssVars['--nav-height'],
    '--max-width': `${cfg.cssVars['--nav-max'] || cfg['maxWidth'] || 1280}px`,
  }

  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [onDarkHero, setOnDarkHero] = useState(true) // default, auto may change
  const navRef = useRef(null)
  const toggleMenu = () => setMenuOpen((s) => !s)

  // scroll -> sticky visual
  useEffect(() => {
    if (!cfg.sticky) return
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset
      setIsScrolled(y > (cfg.stickyThreshold || 24))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [cfg.sticky, cfg.stickyThreshold])

  // contrast auto-detect
  useEffect(() => {
    if (cfg.contrastMode === 'light') {
      setOnDarkHero(false)
      return
    }
    if (cfg.contrastMode === 'dark') {
      setOnDarkHero(true)
      return
    }

    const detect = () => {
      const hero = document.querySelector('#hero')
      if (!hero) {
        setOnDarkHero(true) // safe default for purple/dark hero
        return
      }
      const attr = hero.getAttribute('data-bg')
      if (attr === 'light') {
        setOnDarkHero(false)
        return
      }
      if (attr === 'dark') {
        setOnDarkHero(true)
        return
      }
      // computed background fallback
      try {
        const bg = getComputedStyle(hero).backgroundColor
        const m = bg && bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i)
        if (m) {
          const r = +m[1] / 255
          const g = +m[2] / 255
          const b = +m[3] / 255
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
          setOnDarkHero(lum < 0.6)
          return
        }
      } catch (e) {
        // ignore
      }
      setOnDarkHero(true)
    }

    detect()
    window.addEventListener('resize', detect)
    return () => window.removeEventListener('resize', detect)
  }, [cfg.contrastMode])

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // computed helpers
  const textOnHero = onDarkHero ? 'text-white' : 'text-slate-900'
  const linkOnHero = onDarkHero ? 'text-white/90 hover:text-white' : 'text-slate-800 hover:text-slate-900'
  const bgGlass = onDarkHero ? 'bg-[rgba(6,6,10,0.48)]' : 'bg-[rgba(255,255,255,0.6)]'
  const borderColor = onDarkHero ? 'border-[rgba(255,255,255,0.06)]' : 'border-[rgba(0,0,0,0.06)]'

  return (
    <header
      ref={navRef}
      style={headerVars}
      className={`w-full left-0 right-0 z-50 ${cfg.sticky ? 'fixed top-0' : 'relative'} transition-all duration-300`}
      aria-label="Primary"
    >
      <div
        className={`mx-auto flex items-center justify-between px-6 max-w-[var(--max-width)] h-[var(--nav-height)]`}
        style={
          isScrolled
            ? {
                backdropFilter: `blur(${cfg.cssVars['--nav-blur']})`,
                WebkitBackdropFilter: `blur(${cfg.cssVars['--nav-blur']})`,
                background: onDarkHero ? cfg.cssVars['--glass-dark'] : cfg.cssVars['--glass-light'],
                boxShadow: cfg.cssVars['--nav-elevation'],
                borderBottom: onDarkHero ? `1px solid ${cfg.cssVars['--border-light']}` : `1px solid ${cfg.cssVars['--border-dark']}`,
              }
            : {
                background: 'linear-gradient(180deg, rgba(0,0,0,0.20), rgba(0,0,0,0))', // gentle top tint for distinction (not fully transparent)
                borderBottom: 'none',
              }
        }
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className={`inline-flex items-center gap-3 no-underline ${textOnHero}`}>
            {/* visual industry-standard text logo placeholder */}
            <div
              className="font-extrabold tracking-tight"
              style={{
                fontFamily: cfg.cssVars['--font-stack'],
                fontSize: 18,
                letterSpacing: '-0.02em',
              }}
            >
              {cfg.logoText}
            </div>
            {/* small visual divider (subtle) */}
            <div className={`hidden sm:block h-6 w-px ${onDarkHero ? 'bg-white/6' : 'bg-slate-700/8'}`} />
            <div className={`hidden sm:block text-sm ${onDarkHero ? 'text-white/80' : 'text-slate-600'}`} style={{ fontFamily: cfg.cssVars['--font-stack'] }}>
              Powered by Metvy
            </div>
          </Link>
        </div>

        {/* Middle: links */}
        <nav className="hidden lg:flex lg:items-center lg:gap-8" aria-label="Primary links">
          {cfg.links.map((l) => (
            <a key={l.href} href={l.href} className={`text-sm font-medium transition ${linkOnHero}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right: CTA + mobile toggle */}
        <div className="flex items-center gap-4">
          {/* Primary CTA with premium styling */}
          <a
            href={cfg.applyHref}
            role="button"
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full font-semibold shadow-[0_6px_18px_rgba(139,92,246,0.16)] focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{
              backgroundImage: `linear-gradient(180deg, ${cfg.cssVars['--cta-color']}, ${cfg.cssVars['--cta-color-2']})`,
              color: '#fff',
              boxShadow: '0 6px 24px rgba(0,0,0,0.28), inset 0 -2px 6px rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              transform: isScrolled ? 'translateY(0)' : 'translateY(0)',
            }}
            aria-label="Apply now"
          >
            <span style={{ fontFamily: cfg.cssVars['--font-stack'] }}>Apply</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 ${textOnHero}`}
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              {menuOpen ? (
                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav sheet */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal={menuOpen}
        className={`lg:hidden fixed inset-x-0 top-[var(--nav-height)] z-40 transform transition-transform duration-300 ${menuOpen ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="bg-black/60 backdrop-blur-md min-h-[220px] p-6">
          <div className="flex flex-col gap-5">
            {cfg.links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-lg font-medium text-white">
                {l.label}
              </a>
            ))}
            <a
              href={cfg.applyHref}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center w-full px-4 py-3 rounded-full bg-[var(--cta-color)] text-white font-semibold"
              style={{ backgroundImage: `linear-gradient(180deg, ${cfg.cssVars['--cta-color']}, ${cfg.cssVars['--cta-color-2']})` }}
            >
              Apply
            </a>
          </div>
        </div>
      </div>

      {/* Scoped helper styles — small and intentionally local */}
      <style jsx>{`
        /* set the font stack locally so the navbar uses a premium font if globals aren't set.
           For best results, add Inter or your chosen font in globals.css / layout.js */
        header {
          font-family: ${cfg.cssVars['--font-stack']};
        }

        /* subtle top tint when not scrolled, gives distinction from hero visuals without full opaque bar */
        header > div:first-child {
          transition: background 280ms ease, box-shadow 280ms ease, border-bottom 280ms ease;
        }

        /* Ensure navbar height is respected even if children wrap */
        header .h-[var(--nav-height)] {
          min-height: var(--nav-height);
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            transition: none !important;
          }
        }
      `}</style>
    </header>
  )
}

/* ============================
   Notes & Next Steps (senior-dev checklist)
   ============================
 - For crisp typography in production, add a global font (recommended: Inter / Neue / Roboto) in app/layout.js or styles/globals.css:
     @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap');
   and ensure body uses font-family: Inter, system-ui, ...;

 - Replace the text logo (cfg.logoText) with an inline SVG or <Image priority> for crisp rendering.

 - Colors: edit NAVBAR_CONFIG.cssVars to tune CTA / glass colors. CTA gradient uses --cta-color and --cta-color-2.

 - If you want the navbar to react more aggressively to the background, ensure #hero has data-bg="dark" or data-bg="light" (used by contrastMode: 'auto').

 - Tailwind: this component uses Tailwind classes and relies on backdrop-blur utilities available in Tailwind v3+. Ensure your Tailwind config includes them.

 - Accessibility: consider trapping focus within the mobile dialog while open (library or small focus-trap logic) and add analytics on CTA clicks.

Enjoy — paste this file to components/navbar.js and import in your layout.
*/