// Contact.tsx — Ubicación + contacto con mapa OSM lazy
import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ease, dur, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { MapPin, Phone, Clock, AtSign } from 'lucide-react'

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: 'dirección',
    value: 'San Martín 1420, San Rafael, Mendoza',
    href: 'https://www.openstreetmap.org/?mlat=-34.6177&mlon=-68.3301#map=15/-34.6177/-68.3301',
  },
  {
    icon: Phone,
    label: 'reservas',
    value: '+54 260 000-0000',
    href: 'tel:+5426000000000',
  },
  {
    icon: Clock,
    label: 'horarios',
    value: 'Mar–Dom · 12:00–15:30 · 19:30–23:00',
    href: null,
  },
  {
    icon: AtSign,
    label: 'instagram',
    value: '@crudo.sanrafael',
    href: 'https://instagram.com',
  },
]

// OSM tile URL — no requiere API key
const OSM_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=-68.3451%2C-34.6277%2C-68.3151%2C-34.6077&layer=mapnik&marker=-34.6177%2C-68.3301`

function LazyMap() {
  const [loaded, setLoaded] = useState(false)
  const [visible, setVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // IntersectionObserver — cargar solo cuando está en viewport
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        aspectRatio: '16/9',
        background: '#0E0E1E',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
      }}
    >
      {visible ? (
        <>
          {!loaded && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#0E0E1E',
              }}
              aria-hidden="true"
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                cargando mapa...
              </span>
            </div>
          )}
          <iframe
            title="Ubicación CRUDO — San Rafael, Mendoza"
            src={OSM_EMBED}
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5)',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.4s ease',
            }}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            referrerPolicy="no-referrer"
          />
        </>
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: '#0E0E1E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-hidden="true"
        >
          <MapPin size={32} strokeWidth={1} color="rgba(228,228,242,0.15)" />
        </div>
      )}
    </div>
  )
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 85%',
      },
    })

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: dur.scroll, ease: ease.smooth }
    )
    .fromTo(
      infoRef.current?.querySelectorAll('.contact-item') ?? [],
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: dur.scroll, ease: ease.smooth, stagger: dur.stagger * 1.5 },
      '-=0.4'
    )
    .fromTo(
      mapRef.current,
      { opacity: 0 },
      { opacity: 1, duration: dur.scroll, ease: ease.smooth },
      '-=0.3'
    )
  }, { scope: sectionRef, dependencies: [ScrollTrigger] })

  return (
    <section
      id="contacto"
      ref={sectionRef}
      style={{
        padding: 'var(--s-2xl) 0',
        background: 'var(--color-bg)',
      }}
      aria-labelledby="contacto-heading"
    >
      <div className="wrap">
        <span className="section-number" style={{ display: 'block', marginBottom: '12px' }}>
          06 / ubicación · contacto
        </span>

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--s-xl)' }}
          className="contact-grid"
        >
          {/* Info */}
          <div>
            <h2
              id="contacto-heading"
              ref={headingRef}
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-2xl)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                margin: '0 0 var(--s-lg)',
                opacity: 0,
              }}
            >
              dónde estamos
            </h2>

            <div ref={infoRef} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="contact-item" style={{ opacity: 0 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--t-xs)',
                      color: 'var(--color-muted)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '4px',
                    }}
                  >
                    {label}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={16} strokeWidth={1.5} color="var(--color-process)" style={{ flexShrink: 0 }} />
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        style={{
                          fontFamily: 'var(--font-sec)',
                          fontSize: 'var(--t-base)',
                          color: 'var(--color-text)',
                          fontWeight: 300,
                          transition: 'color 0.2s ease',
                          minHeight: '44px',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-process)' }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                      >
                        {value}
                      </a>
                    ) : (
                      <span
                        style={{
                          fontFamily: 'var(--font-sec)',
                          fontSize: 'var(--t-base)',
                          color: 'var(--color-text)',
                          fontWeight: 300,
                        }}
                      >
                        {value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mapa */}
          <div ref={mapRef} style={{ opacity: 0 }}>
            <LazyMap />
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
                marginTop: '8px',
                letterSpacing: '0.05em',
              }}
            >
              San Rafael, Mendoza · Argentina
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .contact-grid { grid-template-columns: 1fr 1.5fr !important; }
        }
      `}</style>
    </section>
  )
}
