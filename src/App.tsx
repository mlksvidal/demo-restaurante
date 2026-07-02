// App.tsx — Composición de secciones del demo CRUDO
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Menu } from '@/components/Menu'
import { Booking } from '@/components/Booking'
import { Chef } from '@/components/Chef'
import { Gallery } from '@/components/Gallery'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

// Registrar useGSAP una sola vez (necesario para @gsap/react)
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
gsap.registerPlugin(useGSAP)

export default function App() {
  return (
    <SmoothScrollProvider>
      {/* Skip nav a11y */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Menu />
        <Booking />
        <Chef />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      {/* noscript fallback */}
      <noscript>
        <p style={{ textAlign: 'center', padding: '2rem', color: '#E4E4F2', background: '#060610' }}>
          Este sitio requiere JavaScript para funcionar correctamente.
        </p>
      </noscript>
    </SmoothScrollProvider>
  )
}
