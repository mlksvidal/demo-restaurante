// Chef.tsx — Historia / Chef Valentina Casás
// Layout asimétrico: imagen grande izquierda + texto derecha en desktop
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ease, dur, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { ImagePlaceholder } from './ImagePlaceholder'

export function Chef() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      },
    })

    tl.fromTo(
      imgRef.current,
      { opacity: 0, clipPath: 'inset(0 0 30% 0)' },
      { opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: dur.reveal, ease: ease.smooth }
    ).fromTo(
      textRef.current?.querySelectorAll('.reveal-item') ?? [],
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: dur.scroll,
        ease: ease.smooth,
        stagger: dur.stagger * 2,
      },
      '-=0.6'
    )
  }, { scope: sectionRef, dependencies: [ScrollTrigger] })

  return (
    <section
      id="historia"
      ref={sectionRef}
      style={{
        padding: 'var(--s-2xl) 0',
        background: 'var(--color-bg)',
        overflow: 'hidden',
      }}
      aria-labelledby="historia-heading"
    >
      <div className="wrap">
        {/* Section meta */}
        <span className="section-number" style={{ display: 'block', marginBottom: '12px' }}>
          04 / historia · chef
        </span>

        {/* Layout asimétrico */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-xl)',
          }}
          className="chef-grid"
        >
          {/* Imagen chef */}
          <div ref={imgRef} style={{ opacity: 0 }}>
            <ImagePlaceholder
              slot="chef.webp"
              alt="Valentina Casas, chef de CRUDO"
              aspectRatio="3/4"
              style={{ width: '100%' } as React.CSSProperties}
            />
            {/* Caption */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '12px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  letterSpacing: '0.08em',
                }}
              >
                valentina casás · san rafael, mendoza
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-result)',
                  letterSpacing: '0.08em',
                }}
              >
                chef · fundadora
              </span>
            </div>
          </div>

          {/* Texto */}
          <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2
              id="historia-heading"
              className="reveal-item"
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-2xl)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                margin: '0 0 var(--s-md)',
                lineHeight: 1.1,
              }}
            >
              Valentina
              <br />
              Casás
            </h2>

            <p
              className="reveal-item"
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-base)',
                fontWeight: 300,
                color: 'var(--color-muted)',
                lineHeight: 1.7,
                marginBottom: 'var(--s-md)',
                maxWidth: '52ch',
              }}
            >
              Formada en Mendoza y refinada en tres temporadas en el norte de España. Valentina trabaja sin máscaras: cada plato muestra el proceso, no lo oculta.
            </p>

            <p
              className="reveal-item"
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-base)',
                fontWeight: 300,
                color: 'var(--color-muted)',
                lineHeight: 1.7,
                marginBottom: 'var(--s-lg)',
                maxWidth: '52ch',
              }}
            >
              Su cocina parte de producto local en estado crudo —literal y conceptual— y aplica técnica solo donde la naturaleza lo necesita. Sin decorado excesivo. Sin tendencias prestadas.
            </p>

            {/* Stats / datos */}
            <div className="reveal-item" style={{ display: 'flex', gap: 'var(--s-md)', flexWrap: 'wrap' }}>
              {[
                { num: '12', label: 'años de carrera' },
                { num: '3', label: 'temporadas en España' },
                { num: '4', label: 'categorías en menú' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--t-xl)',
                      fontWeight: 400,
                      color: 'var(--color-process)',
                      display: 'block',
                      lineHeight: 1,
                    }}
                  >
                    {num}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-xs)',
                      color: 'var(--color-muted)',
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Cita */}
            <blockquote
              className="reveal-item"
              style={{
                marginTop: 'var(--s-lg)',
                paddingLeft: 'var(--s-md)',
                borderLeft: '2px solid var(--color-result)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-lg)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  color: 'var(--color-text)',
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                "La técnica es invisible cuando está bien aplicada. El sabor habla."
              </p>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Ambiente image — full bleed */}
      <div
        style={{
          marginTop: 'var(--s-2xl)',
          overflow: 'hidden',
        }}
      >
        <ImagePlaceholder
          slot="ambiente.webp"
          alt="Sala del restaurante CRUDO, San Rafael, Mendoza"
          aspectRatio="21/9"
          style={{ width: '100%' } as React.CSSProperties}
        />
      </div>

      <style>{`
        @media (min-width: 768px) {
          .chef-grid { grid-template-columns: 1fr 1.2fr !important; }
        }
      `}</style>
    </section>
  )
}
