// Menu.tsx — Menú digital editorial: categorías + platos con precio ARS
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { menuCategories, formatARS, type MenuCategory } from '@/data/menu'
import { ImagePlaceholder } from './ImagePlaceholder'

const TAG_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  'chef recomienda': {
    bg: 'var(--color-result-bg)',
    color: 'var(--color-result)',
    border: 'var(--color-result-bd)',
  },
  vegetariano: {
    bg: 'rgba(155, 255, 90, 0.08)',
    color: '#9BFF5A',
    border: 'rgba(155, 255, 90, 0.25)',
  },
  estacional: {
    bg: 'var(--color-transform-bg)',
    color: 'var(--color-transform)',
    border: 'var(--color-transform-bd)',
  },
  'por servicio': {
    bg: 'var(--color-process-bg)',
    color: 'var(--color-process)',
    border: 'var(--color-process-bd)',
  },
}

const CATEGORY_ACCENT: Record<string, string> = {
  process: 'var(--color-process)',
  transform: 'var(--color-transform)',
  result: 'var(--color-result)',
}

// Dish image slot mapping (thumbnail 1:1)
const DISH_IMAGE_SLOTS: Record<string, string> = {
  'Tierra de remolacha': 'dish-1.webp',
  'Médula con masa madre': 'dish-2.webp',
  'Crudo de corvina': 'dish-3.webp',
  'Cabrito de la cordillera': 'dish-4.webp',
  'Hongos del Pehuén': 'dish-5.webp',
  'Trucha del Diamante': 'dish-6.webp',
  'Costillar de vaca vieja': 'dish-7.webp',
  'Chocolate negro del NOA': 'dish-8.webp',
  'Damasco en tres estados': 'dish-9.webp',
  'Maridaje de temporada': 'dish-10.webp',
  'Sin alcohol — serie herbal': 'dish-10.webp',
}

function CategoryTab({
  cat,
  active,
  onClick,
}: {
  cat: MenuCategory
  active: boolean
  onClick: () => void
}) {
  const accent = CATEGORY_ACCENT[cat.tag_color]

  return (
    <button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--t-xs)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: active ? accent : 'var(--color-muted)',
        padding: '10px 0',
        paddingRight: 'var(--s-md)',
        borderBottom: active ? `2px solid ${accent}` : '2px solid transparent',
        transition: 'color 0.2s ease, border-color 0.2s ease',
        whiteSpace: 'nowrap',
        minHeight: '44px',
      }}
      aria-selected={active}
      role="tab"
    >
      {cat.label}
    </button>
  )
}

function DishCard({ item, index }: { item: (typeof menuCategories)[0]['items'][0]; index: number }) {
  const slot = DISH_IMAGE_SLOTS[item.name] ?? `dish-${index + 1}.webp`

  return (
    <article
      className="card-lift"
      style={{
        display: 'grid',
        gridTemplateColumns: '80px 1fr auto',
        gap: 'var(--s-sm)',
        alignItems: 'start',
        padding: 'var(--s-sm) 0',
        borderBottom: '1px solid var(--color-border)',
        background: 'transparent',
      }}
    >
      {/* Thumbnail — .lift-img recibe zoom al hover del padre .card-lift */}
      <div
        style={{ width: '80px', height: '80px', flexShrink: 0, overflow: 'hidden' }}
      >
        <ImagePlaceholder
          slot={slot}
          alt={item.name}
          aspectRatio="1/1"
          className="lift-img"
          style={{ width: '80px', height: '80px' } as React.CSSProperties}
        />
      </div>

      {/* Info */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
          <h3
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-base)',
              fontWeight: 600,
              color: 'var(--color-text)',
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            {item.name}
          </h3>
          {item.tag && TAG_STYLES[item.tag] && (
            <span
              style={{
                ...TAG_STYLES[item.tag],
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '2px 8px',
                border: `1px solid ${TAG_STYLES[item.tag].border}`,
                background: TAG_STYLES[item.tag].bg,
                color: TAG_STYLES[item.tag].color,
                whiteSpace: 'nowrap',
              }}
            >
              {item.tag}
            </span>
          )}
        </div>
        <p
          style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-sm)',
            fontWeight: 300,
            color: 'var(--color-muted)',
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          {item.description}
        </p>
      </div>

      {/* Precio */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--t-sm)',
          fontWeight: 400,
          color: 'var(--color-text)',
          whiteSpace: 'nowrap',
          textAlign: 'right',
          paddingTop: '2px',
          letterSpacing: '0.02em',
        }}
      >
        {formatARS(item.price_ars)}
      </div>
    </article>
  )
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return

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
  }, { scope: sectionRef, dependencies: [ScrollTrigger] })

  const currentCategory = menuCategories[activeCategory]
  const accent = CATEGORY_ACCENT[currentCategory.tag_color]

  return (
    <section
      id="menu"
      ref={sectionRef}
      style={{
        padding: 'var(--s-2xl) 0',
        background: 'var(--color-bg)',
      }}
      aria-labelledby="menu-heading"
    >
      <div className="wrap">
        {/* Header */}
        <div style={{ marginBottom: 'var(--s-lg)' }}>
          <span className="section-number" style={{ display: 'block', marginBottom: '12px' }}>
            02 / menú digital
          </span>
          <h2
            id="menu-heading"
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
            lo que hay hoy
          </h2>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Categorías del menú"
          style={{
            display: 'flex',
            overflowX: 'auto',
            borderBottom: '1px solid var(--color-border)',
            marginBottom: 'var(--s-lg)',
            scrollbarWidth: 'none',
          }}
        >
          {menuCategories.map((cat, i) => (
            <CategoryTab
              key={cat.id}
              cat={cat}
              active={i === activeCategory}
              onClick={() => setActiveCategory(i)}
            />
          ))}
        </div>

        {/* Items */}
        <div
          ref={contentRef}
          role="tabpanel"
          aria-label={currentCategory.label}
        >
          {/* Category accent line */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: 'var(--s-md)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '2px',
                background: accent,
              }}
              aria-hidden="true"
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: accent,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {currentCategory.label}
            </span>
          </div>

          {/* Dish list — 2 columnas en desktop para usar el ancho completo */}
          <div className="menu-dish-grid">
            {currentCategory.items.map((item, i) => (
              <DishCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Nota de precios */}
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            color: 'var(--color-muted)',
            marginTop: 'var(--s-md)',
            letterSpacing: '0.05em',
          }}
        >
          precios en ARS · iva incluido · menú de temporada, sujeto a cambios sin previo aviso
        </p>
      </div>

      <style>{`
        /* Menú: 2 columnas de platos en desktop — elimina vacío a la derecha */
        .menu-dish-grid {
          display: grid;
          grid-template-columns: 1fr;
        }
        @media (min-width: 1024px) {
          .menu-dish-grid {
            grid-template-columns: 1fr 1fr;
            gap: 0 var(--s-xl);
          }
          /* Separador vertical entre columnas en desktop */
          .menu-dish-grid > article {
            border-bottom: 1px solid var(--color-border);
          }
        }
      `}</style>
    </section>
  )
}
