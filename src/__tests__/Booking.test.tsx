import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { Booking } from '@/components/Booking'

// Mock SmoothScrollProvider
vi.mock('@/providers/SmoothScrollProvider', () => ({
  useSmoothScroll: () => ({ scrollTo: vi.fn() }),
  SmoothScrollProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

// Mock delay helper — resuelve inmediatamente en tests
vi.mock('@/lib/delay', () => ({
  delay: () => Promise.resolve(),
}))

// Mock GSAP/useGSAP — invocar el callback inmediatamente para no bloquear renders
vi.mock('@gsap/react', () => ({
  useGSAP: (cb: () => void) => { try { cb() } catch { /* GSAP no disponible en test */ } },
}))
vi.mock('@/lib/gsap', () => ({
  gsap: {
    fromTo: vi.fn(),
    timeline: () => ({ fromTo: vi.fn() }),
    set: vi.fn(),
  },
  ease: { smooth: 'linear' },
  dur: { scroll: 0, mid: 0, stagger: 0, reveal: 0 },
  ScrollTrigger: {},
  prefersReducedMotion: () => true, // true → skip animations en tests
}))

describe('Booking form', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form fields', () => {
    render(<Booking />)
    expect(screen.getByLabelText(/fecha/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/personas/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/turno/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/teléfono de contacto/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toBeInTheDocument()
  })

  it('shows validation errors on empty submit', () => {
    render(<Booking />)
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))
    expect(screen.getByText(/seleccioná una fecha/i)).toBeInTheDocument()
    expect(screen.getByText(/seleccioná el número de personas/i)).toBeInTheDocument()
    expect(screen.getByText(/elegí un turno/i)).toBeInTheDocument()
    expect(screen.getByText(/ingresá tu nombre/i)).toBeInTheDocument()
    expect(screen.getByText(/ingresá un teléfono/i)).toBeInTheDocument()
  })

  it('shows phone format error for invalid phone', () => {
    render(<Booking />)
    fireEvent.change(screen.getByLabelText(/teléfono de contacto/i), { target: { value: 'abc' } })
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))
    expect(screen.getByText(/formato de teléfono inválido/i)).toBeInTheDocument()
  })

  it('clears field error when user types', () => {
    render(<Booking />)
    // Trigger errors
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))
    expect(screen.getByText(/ingresá tu nombre/i)).toBeInTheDocument()
    // Type in name field clears error
    fireEvent.change(screen.getByLabelText(/nombre completo/i), { target: { value: 'Valentina' } })
    expect(screen.queryByText(/ingresá tu nombre/i)).not.toBeInTheDocument()
  })

  it('shows loading state during submission with valid form', async () => {
    render(<Booking />)

    const today = new Date()
    today.setDate(today.getDate() + 7)
    const dateStr = today.toISOString().split('T')[0] ?? ''

    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: dateStr } })
    fireEvent.change(screen.getByLabelText(/personas/i), { target: { value: '2' } })
    fireEvent.change(screen.getByLabelText(/turno/i), { target: { value: 'dinner-2000' } })
    fireEvent.change(screen.getByLabelText(/nombre completo/i), { target: { value: 'Test User' } })
    fireEvent.change(screen.getByLabelText(/teléfono de contacto/i), { target: { value: '+54 260 123-4567' } })

    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))

    // Loading state visible immediately after submit (before timer advances)
    expect(screen.getByText(/procesando/i)).toBeInTheDocument()
  })

  it('shows success state after mock delay completes', async () => {
    render(<Booking />)

    const today = new Date()
    today.setDate(today.getDate() + 7)
    const dateStr = today.toISOString().split('T')[0] ?? ''

    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: dateStr } })
    fireEvent.change(screen.getByLabelText(/personas/i), { target: { value: '2' } })
    fireEvent.change(screen.getByLabelText(/turno/i), { target: { value: 'dinner-2000' } })
    fireEvent.change(screen.getByLabelText(/nombre completo/i), { target: { value: 'Test User' } })
    fireEvent.change(screen.getByLabelText(/teléfono de contacto/i), { target: { value: '+54 260 123-4567' } })

    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))

    // delay es mock → resuelve inmediatamente, success aparece en el siguiente tick
    await waitFor(() => {
      expect(screen.getByText(/reserva recibida/i)).toBeInTheDocument()
    })
  })

  it('resets form after clicking nueva reserva', async () => {
    render(<Booking />)

    const today = new Date()
    today.setDate(today.getDate() + 7)
    const dateStr = today.toISOString().split('T')[0] ?? ''

    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: dateStr } })
    fireEvent.change(screen.getByLabelText(/personas/i), { target: { value: '2' } })
    fireEvent.change(screen.getByLabelText(/turno/i), { target: { value: 'dinner-2000' } })
    fireEvent.change(screen.getByLabelText(/nombre completo/i), { target: { value: 'Test User' } })
    fireEvent.change(screen.getByLabelText(/teléfono de contacto/i), { target: { value: '+54 260 123-4567' } })
    fireEvent.click(screen.getByRole('button', { name: /confirmar reserva/i }))

    await waitFor(() => screen.getByText(/reserva recibida/i))

    fireEvent.click(screen.getByRole('button', { name: /nueva reserva/i }))
    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toBeInTheDocument()
  })
})
