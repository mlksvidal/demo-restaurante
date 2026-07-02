// Gallery.tsx — Galería de platos: grid masonry con staggered reveals
// Desktop: 3 columnas masonry · Mobile: 1 columna lineal
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ease, dur, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { galleryItems } from '@/data/gallery'
import { ImagePlaceholder } from './ImagePlaceholder'

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return

    // Heading
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: dur.scroll,
        ease: ease.smooth,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        },
      }
    )

    // Items stagger
    const items = itemsRef.current?.querySelectorAll('.gallery-item')
    if (items) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: dur.scroll,
          ease: ease.smooth,
          stagger: dur.stagger,
          scrollTrigger: {
            trigger: itemsRef.current,
            start: 'top 80%',
          },
        }
      )
    }
  }, { scope: sectionRef, dependencies: [ScrollTrigger] })

  return (
    <section
      id="galeria"
      ref={sectionRef}
      style={{
        padding: 'var(--s-2xl) 0',
        background: '#0D0D14',
      }}
      aria-labelledby="galeria-heading"
    >
      <div className="wrap">
        {/* Header */}
        <div style={{ marginBottom: 'var(--s-lg)' }}>
          <span className="section-number" style={{ display: 'block', marginBottom: '12px' }}>
            05 / galería de platos
          </span>
          <h2
            id="galeria-heading"
            ref={headingRef}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-2xl)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              margin: 0,
              opacity: 0,
            }}
          >
            el plato como imagen
          </h2>
        </div>

        {/* Masonry grid — 1 col mobile, 3 col desktop */}
        <div
          ref={itemsRef}
          className="gallery-masonry"
          style={{
            columns: 1,
            gap: 'var(--s-sm)',
          }}
        >
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="gallery-item card-lift"
              style={{
                opacity: 0,
                breakInside: 'avoid',
                marginBottom: 'var(--s-sm)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <ImagePlaceholder
                slot={item.slot}
                alt={item.alt}
                aspectRatio={item.height > item.width ? '3/4' : '4/3'}
                className="lift-img"
                style={{ width: '100%' } as React.CSSProperties}
              />
              {/* Caption overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '12px',
                  background: 'linear-gradient(to top, rgba(6,6,16,0.85) 0%, transparent 100%)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                className="gallery-caption"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-xs)',
                    color: 'var(--color-text)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .gallery-masonry { columns: 2 !important; }
        }
        @media (min-width: 1024px) {
          .gallery-masonry { columns: 3 !important; }
        }
        .gallery-item:hover .gallery-caption {
          opacity: 1 !important;
        }
        @media (max-width: 767px) {
          .gallery-caption { opacity: 1 !important; }
        }
      `}</style>
    </section>
  )
}
