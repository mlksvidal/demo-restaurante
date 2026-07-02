// ImagePlaceholder.tsx
// Renderiza la imagen real de /assets/{slot} cubriendo el contenedor.
// Si la imagen falla, queda el fondo dark como fallback.

interface ImagePlaceholderProps {
  slot: string           // nombre del archivo: "hero.webp"
  width?: number
  height?: number
  className?: string
  aspectRatio?: string   // ej: "16/9", "4/3", "1/1"
  style?: React.CSSProperties
  children?: React.ReactNode
  alt?: string
}

export function ImagePlaceholder({
  slot,
  width,
  height,
  className = '',
  aspectRatio,
  style: styleProp,
  children,
  alt = '',
}: ImagePlaceholderProps) {
  const style: React.CSSProperties = {
    backgroundColor: '#0D0D14',
    position: 'relative',
    overflow: 'hidden',
    ...(aspectRatio ? { aspectRatio } : {}),
    ...(width && !aspectRatio ? { width } : {}),
    ...(height && !aspectRatio ? { height } : {}),
    ...styleProp,
  }

  const isHero = slot.includes('hero')

  return (
    <div className={`img-slot ${className}`} style={style} data-slot={slot}>
      <img
        src={`/assets/${slot}`}
        alt={alt}
        loading={isHero ? 'eager' : 'lazy'}
        fetchPriority={isHero ? 'high' : 'auto'}
        decoding="async"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
        onError={(e) => {
          ;(e.currentTarget as HTMLImageElement).style.display = 'none'
        }}
      />
      {children}
    </div>
  )
}
