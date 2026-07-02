// menu.ts — Datos del menú CRUDO (mock, generados desde brand.json)
// 4 categorías · 10 platos · precios ARS

export interface MenuItem {
  name: string
  description: string
  price_ars: number
  tag?: string | null
}

export interface MenuCategory {
  id: string
  label: string
  tag_color: 'process' | 'transform' | 'result'
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'entradas',
    label: 'entradas · apertura',
    tag_color: 'process',
    items: [
      {
        name: 'Tierra de remolacha',
        description: 'remolacha ahumada en frío · polvo de aceituna negra · aceite de yuzu · micro cilantro',
        price_ars: 5800,
        tag: null,
      },
      {
        name: 'Médula con masa madre',
        description: 'hueso de tuétano asado · tostada de masa madre de nuez · escamas de sal negra · romero fresco',
        price_ars: 7200,
        tag: 'chef recomienda',
      },
      {
        name: 'Crudo de corvina',
        description: 'corvina fresca en láminas · leche de tigre de malbec · papa aireada · ají andino encurtido',
        price_ars: 8400,
        tag: null,
      },
    ],
  },
  {
    id: 'principales',
    label: 'principales · núcleo',
    tag_color: 'transform',
    items: [
      {
        name: 'Cabrito de la cordillera',
        description: 'cabrito de productor local asado a baja temperatura 18hs · chimichurri seco · papas andinas aplastadas · jugo reducido de sus huesos',
        price_ars: 18500,
        tag: 'chef recomienda',
      },
      {
        name: 'Hongos del Pehuén',
        description: 'hongos silvestres salteados a fuego vivo · espuma de piñón · manteca de hierbas nativas · caldo de kombu',
        price_ars: 14200,
        tag: 'vegetariano',
      },
      {
        name: 'Trucha del Diamante',
        description: 'trucha del Río Diamante curada 4hs en sal y azúcar · puré ahumado de coliflor · beurre blanc de manzana verde · huevas de trucha',
        price_ars: 16800,
        tag: null,
      },
      {
        name: 'Costillar de vaca vieja',
        description: 'costillar madurado 45 días · salsa de tuétano y malbec · cebolla de verdeo carbonizada · papa soufflé',
        price_ars: 22000,
        tag: null,
      },
    ],
  },
  {
    id: 'postres',
    label: 'postres · cierre',
    tag_color: 'result',
    items: [
      {
        name: 'Chocolate negro del NOA',
        description: 'ganache de cacao salteño 72% · tierra de café · helado de caramelo amargo · sal en escamas',
        price_ars: 5200,
        tag: null,
      },
      {
        name: 'Damasco en tres estados',
        description: 'damasco fresco · damasco fermentado · sorbete de damasco ahumado · aceite de oliva virgen · flores de tomillo',
        price_ars: 4800,
        tag: 'estacional',
      },
    ],
  },
  {
    id: 'maridaje',
    label: 'maridaje · proceso',
    tag_color: 'process',
    items: [
      {
        name: 'Maridaje de temporada',
        description: 'selección de 4 vinos de bodegas boutique de San Rafael · copa por copa · presentados con nota técnica en tarjeta',
        price_ars: 12000,
        tag: 'por servicio',
      },
      {
        name: 'Sin alcohol — serie herbal',
        description: '3 preparaciones sin alcohol con hierbas nativas · macerados fríos · soda artesanal de flores · fermentado de manzana',
        price_ars: 7500,
        tag: null,
      },
    ],
  },
]

export function formatARS(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(amount)
}
