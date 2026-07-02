// Navbar.tsx — Hamburger mobile + transparent-blur on scroll
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Menu } from 'lucide-react'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

const NAV_LINKS = [
  { href: '#menu', label: 'menú' },
  { href: '#reserva', label: 'reserva' },
  { href: '#historia', label: 'historia' },
  { href: '#galeria', label: 'galería' },
  { href: '#contacto', label: 'contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Bloquear scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNav = useCallback((href: string) => {
    setOpen(false)
    setTimeout(() => {
      scrollTo(href, { offset: -72 })
    }, 350)
  }, [scrollTo])

  return (
    <>
      <header
        role="banner"
        className={scrolled ? 'glass' : ''}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 'var(--z-sticky)' as unknown as number,
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
          ...(!scrolled
            ? {
                background: 'transparent',
                borderBottom: '1px solid transparent',
              }
            : {}),
        }}
      >
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNav('#hero') }}
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-text)',
            }}
            aria-label="CRUDO — ir al inicio"
          >
            CRUDO
          </a>

          {/* Nav desktop */}
          <nav role="navigation" aria-label="Navegación principal" style={{ display: 'none' }} className="hidden-mobile-nav">
            <ul style={{ display: 'flex', gap: 'var(--s-md)', listStyle: 'none', margin: 0, padding: 0 }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                    style={{
                      fontFamily: 'var(--font)',
                      fontSize: 'var(--t-sm)',
                      fontWeight: 400,
                      letterSpacing: '0.06em',
                      color: 'var(--color-muted)',
                      transition: 'color 0.2s ease',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Reserva CTA desktop */}
          <a
            href="#reserva"
            onClick={(e) => { e.preventDefault(); handleNav('#reserva') }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '10px 20px',
              border: '1px solid var(--color-process)',
              color: 'var(--color-process)',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'background 0.2s ease, color 0.2s ease',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
            }}
            className="hidden-mobile-cta"
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'var(--color-process)'
              el.style.color = '#fff'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
              el.style.color = 'var(--color-process)'
            }}
          >
            reservar mesa
          </a>

          {/* Hamburger */}
          <button
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text)',
              padding: '10px',
              minHeight: '44px',
              minWidth: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="hamburger-btn"
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(6, 6, 16, 0.6)',
                zIndex: 1019,
              }}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.nav
              role="navigation"
              aria-label="Menú mobile"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 'min(80vw, 320px)',
                background: '#0E0E1E',
                borderLeft: '1px solid rgba(228,228,242,0.07)',
                zIndex: 1030,
                display: 'flex',
                flexDirection: 'column',
                padding: '80px var(--s-lg) var(--s-lg)',
              }}
            >
              {/* Mono label */}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 'var(--s-md)',
                }}
              >
                navegación
              </span>

              <ul style={{ listStyle: 'none', margin: 0, padding: 0, flex: 1 }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font)',
                        fontSize: 'var(--t-xl)',
                        fontWeight: 500,
                        letterSpacing: '-0.01em',
                        color: 'var(--color-text)',
                        padding: '10px 0',
                        borderBottom: '1px solid var(--color-border)',
                        transition: 'color 0.2s ease',
                        minHeight: '44px',
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-result)' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* CTA mobile */}
              <motion.a
                href="#reserva"
                onClick={(e) => { e.preventDefault(); handleNav('#reserva') }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '14px 24px',
                  border: '1px solid var(--color-process)',
                  color: 'var(--color-process)',
                  textAlign: 'center',
                  marginTop: 'var(--s-md)',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                reservar mesa
              </motion.a>

              {/* Inkbrand micro-copy */}
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'rgba(228,228,242,0.2)',
                  letterSpacing: '0.06em',
                  marginTop: 'var(--s-sm)',
                  textAlign: 'center',
                }}
              >
                crudo · san rafael · mendoza
              </span>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* CSS — mostrar nav/CTA desktop en md+, ocultar hamburger en md+ */}
      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile-nav { display: flex !important; }
          .hidden-mobile-cta { display: flex !important; }
          .hamburger-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile-nav { display: none !important; }
          .hidden-mobile-cta { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
