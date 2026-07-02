// Hero.tsx — Inmersivo, media a sangre, headline + micro-copy + scroll cue
// GSAP clip-path reveal en headline, scroll cue animado
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { ChevronDown } from 'lucide-react'
import { ImagePlaceholder } from './ImagePlaceholder'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLButtonElement>(null)
  const { scrollTo } = useSmoothScroll()

  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set([headlineRef.current, subRef.current, metaRef.current, scrollCueRef.current], {
        opacity: 1,
        clipPath: 'none',
        y: 0,
      })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: ease.smooth } })

    // Clip-path reveal en headline — de abajo hacia arriba
    tl.fromTo(
      headlineRef.current,
      { clipPath: 'inset(0 0 100% 0)', y: 20 },
      { clipPath: 'inset(0 0 0% 0)', y: 0, duration: dur.reveal + 0.2 }
    )
    .fromTo(
      subRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: dur.scroll },
      '-=0.5'
    )
    .fromTo(
      metaRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: dur.mid },
      '-=0.3'
    )
    .fromTo(
      scrollCueRef.current,
      { opacity: 0 },
      { opacity: 1, duration: dur.mid },
      '-=0.1'
    )
  }, { scope: containerRef })

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        background: '#060610',
      }}
      aria-label="Hero CRUDO"
    >
      {/* Imagen de fondo — placeholder hasta image-agent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <ImagePlaceholder
          slot="hero.webp"
          className="w-full h-full"
          aspectRatio="unset"
          style={{ width: '100%', height: '100%' } as React.CSSProperties}
        />
      </div>

      {/* Overlay gradient */}
      <div
        className="overlay-hero"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Blob A — ámbar (fuego, brasa) */}
      <div
        className="hero-blob hero-blob--a"
        style={{
          top: '15%',
          right: '-8%',
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Blob B — cobre oscuro (raíz, producto) */}
      <div
        className="hero-blob hero-blob--b"
        style={{
          bottom: '25%',
          left: '-5%',
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Contenido del hero */}
      <div
        className="wrap"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: 'clamp(48px, 8vh, 96px)',
        }}
      >
        {/* Micro-copy de sistema — número de sección */}
        <div
          ref={metaRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: 'var(--s-md)',
            opacity: 0,
          }}
        >
          <span className="section-number">01 / restaurante de autor</span>
          <span
            style={{
              width: '32px',
              height: '1px',
              background: 'var(--color-result)',
              display: 'block',
            }}
            aria-hidden="true"
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: 'var(--color-result)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            san rafael · mendoza
          </span>
        </div>

        {/* Headline principal */}
        <h1
          ref={headlineRef}
          style={{
            fontFamily: 'var(--font)',
            fontSize: 'var(--t-hero)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 0.92,
            color: 'var(--color-text)',
            marginBottom: 'var(--s-md)',
            clipPath: 'inset(0 0 100% 0)',
            maxWidth: '14ch',
          }}
        >
          CRUDO
          <br />
          <span
            style={{
              color: 'var(--color-result)',
              fontSize: 'clamp(1rem, 3vw, 1.8rem)',
              fontWeight: 400,
              letterSpacing: '0.02em',
              lineHeight: 1.4,
              display: 'block',
              marginTop: '0.2em',
              fontFamily: 'var(--font-sec)',
            }}
          >
            técnica sin disfraz.
          </span>
        </h1>

        {/* Subtítulo */}
        <p
          ref={subRef}
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-lg)',
            fontWeight: 300,
            color: 'var(--color-muted)',
            maxWidth: '52ch',
            lineHeight: 1.5,
            opacity: 0,
          }}
        >
          Valentina Casás · cocina experimental de producto local. Sin máscaras, sin decorado excesivo. Solo proceso visible.
        </p>
      </div>

      {/* Scroll cue */}
      <button
        ref={scrollCueRef}
        onClick={() => scrollTo('#menu', { offset: -72 })}
        aria-label="Ir al menú"
        style={{
          position: 'absolute',
          bottom: '32px',
          right: 'var(--gutter)',
          zIndex: 2,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--color-muted)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          opacity: 0,
          transition: 'color 0.2s ease',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)' }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}
        >
          scroll
        </span>
        <ChevronDown size={16} strokeWidth={1.5} />
      </button>
    </section>
  )
}
