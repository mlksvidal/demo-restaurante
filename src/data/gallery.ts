// gallery.ts — Slots de galería de platos (placeholders hasta que image-agent genere)

export interface GalleryItem {
  id: string
  src: string
  alt: string
  slot: string  // nombre del archivo esperado
  width: number
  height: number
  caption?: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/assets/gal-1.webp',
    alt: 'Tierra de remolacha — remolacha ahumada con polvo de aceituna negra',
    slot: 'gal-1.webp',
    width: 800,
    height: 600,
    caption: 'Tierra de remolacha',
  },
  {
    id: 'gal-2',
    src: '/assets/gal-2.webp',
    alt: 'Médula con masa madre — tuétano asado con tostada de nuez',
    slot: 'gal-2.webp',
    width: 800,
    height: 600,
    caption: 'Médula con masa madre',
  },
  {
    id: 'gal-3',
    src: '/assets/gal-3.webp',
    alt: 'Cabrito de la cordillera — asado 18 horas a baja temperatura',
    slot: 'gal-3.webp',
    width: 800,
    height: 1000,
    caption: 'Cabrito de la cordillera',
  },
  {
    id: 'gal-4',
    src: '/assets/gal-4.webp',
    alt: 'Trucha del Diamante — trucha curada con beurre blanc de manzana verde',
    slot: 'gal-4.webp',
    width: 800,
    height: 600,
    caption: 'Trucha del Diamante',
  },
  {
    id: 'gal-5',
    src: '/assets/gal-5.webp',
    alt: 'Hongos del Pehuén — hongos silvestres con espuma de piñón',
    slot: 'gal-5.webp',
    width: 800,
    height: 1000,
    caption: 'Hongos del Pehuén',
  },
  {
    id: 'gal-6',
    src: '/assets/gal-6.webp',
    alt: 'Damasco en tres estados — postre de temporada con damasco fermentado',
    slot: 'gal-6.webp',
    width: 800,
    height: 600,
    caption: 'Damasco en tres estados',
  },
]
