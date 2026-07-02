// Footer.tsx — Links + mención Inkbrand + Lucide icons
import { AtSign, Mail, ExternalLink } from 'lucide-react'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      style={{
        background: '#030308',
        borderTop: '1px solid rgba(228,228,242,0.06)',
        padding: 'var(--s-xl) 0 var(--s-md)',
      }}
    >
      <div className="wrap">
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 'var(--s-lg)',
            marginBottom: 'var(--s-xl)',
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text)',
                margin: '0 0 8px',
              }}
            >
              CRUDO
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
                letterSpacing: '0.08em',
                margin: 0,
              }}
            >
              técnica sin disfraz.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation" style={{ display: 'flex', gap: 'var(--s-xl)', flexWrap: 'wrap' }}>
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-muted)',
                  marginBottom: '12px',
                }}
              >
                sitio
              </p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['menú', 'reserva', 'historia', 'galería', 'contacto'].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link === 'historia' ? 'historia' : link === 'galería' ? 'galeria' : link}`}
                      style={{
                        fontFamily: 'var(--font-sec)',
                        fontSize: 'var(--t-sm)',
                        fontWeight: 300,
                        color: 'var(--color-muted)',
                        transition: 'color 0.2s ease',
                        minHeight: '44px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-muted)',
                  marginBottom: '12px',
                }}
              >
                contacto
              </p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-sm)',
                      fontWeight: 300,
                      color: 'var(--color-muted)',
                      transition: 'color 0.2s ease',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)' }}
                  >
                    <AtSign size={14} strokeWidth={1.5} />
                    @crudo.sanrafael
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:reservas@crudo.com.ar"
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-sm)',
                      fontWeight: 300,
                      color: 'var(--color-muted)',
                      transition: 'color 0.2s ease',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)' }}
                  >
                    <Mail size={14} strokeWidth={1.5} />
                    reservas@crudo.com.ar
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: 'rgba(228,228,242,0.06)', marginBottom: 'var(--s-md)' }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: 'rgba(228,228,242,0.3)',
              letterSpacing: '0.06em',
            }}
          >
            © {year} CRUDO · San Rafael, Mendoza
          </span>

          <a
            href="https://inkbrand.com.ar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: 'rgba(228,228,242,0.28)',
              letterSpacing: '0.06em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'color 0.2s ease',
              minHeight: '44px',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--color-result)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'rgba(228,228,242,0.28)'
            }}
            aria-label="Diseñado por Inkbrand (abre en nueva pestaña)"
          >
            diseñado por Inkbrand
            <ExternalLink size={10} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  )
}
