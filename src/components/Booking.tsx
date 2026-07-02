// Booking.tsx — Reserva de mesa: flujo mock fecha→personas→turno→confirmar
// Con validación, estados idle/loading/success

import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ease, dur, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { Calendar, Users, Clock, CheckCircle, Loader } from 'lucide-react'
import { delay } from '@/lib/delay'

interface BookingForm {
  date: string
  guests: string
  shift: string
  name: string
  phone: string
}

interface BookingErrors {
  date?: string
  guests?: string
  shift?: string
  name?: string
  phone?: string
}

const SHIFTS = [
  { value: 'lunch-1230', label: 'Almuerzo · 12:30' },
  { value: 'lunch-1430', label: 'Almuerzo · 14:30' },
  { value: 'dinner-2000', label: 'Cena · 20:00' },
  { value: 'dinner-2130', label: 'Cena · 21:30' },
]

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8']

function validate(form: BookingForm): BookingErrors {
  const errors: BookingErrors = {}
  if (!form.date) errors.date = 'Seleccioná una fecha'
  if (!form.guests) errors.guests = 'Seleccioná el número de personas'
  if (!form.shift) errors.shift = 'Elegí un turno'
  if (!form.name.trim()) errors.name = 'Ingresá tu nombre'
  if (!form.phone.trim()) {
    errors.phone = 'Ingresá un teléfono de contacto'
  } else if (!/^[\d\s+\-()]{7,20}$/.test(form.phone.trim())) {
    errors.phone = 'Formato de teléfono inválido'
  }
  return errors
}

// Get today's date in YYYY-MM-DD format for min date
function getTodayStr(): string {
  const d = new Date()
  return d.toISOString().split('T')[0] ?? ''
}

// Get date 90 days from now
function getMaxDateStr(): string {
  const d = new Date()
  d.setDate(d.getDate() + 90)
  return d.toISOString().split('T')[0] ?? ''
}

export function Booking() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const [form, setForm] = useState<BookingForm>({
    date: '',
    guests: '',
    shift: '',
    name: '',
    phone: '',
  })
  const [errors, setErrors] = useState<BookingErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  useGSAP(() => {
    if (prefersReducedMotion()) return

    gsap.fromTo(
      [headingRef.current, formRef.current],
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: dur.scroll,
        ease: ease.smooth,
        stagger: 0.15,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        },
      }
    )
  }, { scope: sectionRef, dependencies: [ScrollTrigger] })

  const handleChange = (field: keyof BookingForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setStatus('loading')
    // Mock async — simula 1.5s de server (mockeable en tests via @/lib/delay)
    await delay(1500)
    setStatus('success')
  }

  const handleReset = () => {
    setForm({ date: '', guests: '', shift: '', name: '', phone: '' })
    setErrors({})
    setStatus('idle')
  }

  const inputBase: React.CSSProperties = {
    fontFamily: 'var(--font)',
    fontSize: '1rem', // ≥16px en mobile — sin autozoom iOS
    fontWeight: 400,
    color: 'var(--color-text)',
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    padding: '12px 16px',
    width: '100%',
    transition: 'border-color 0.2s ease',
    outline: 'none',
    borderRadius: 0,
    appearance: 'none' as const,
    WebkitAppearance: 'none',
  }

  const labelBase: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--t-xs)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: 'var(--color-muted)',
    display: 'block',
    marginBottom: '8px',
  }

  const errorStyle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--t-xs)',
    color: '#FF5B5B',
    marginTop: '4px',
    letterSpacing: '0.05em',
  }

  return (
    <section
      id="reserva"
      ref={sectionRef}
      style={{
        padding: 'var(--s-2xl) 0',
        background: '#0D0D14',
      }}
      aria-labelledby="reserva-heading"
    >
      <div className="wrap">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-xl)',
          }}
          className="booking-grid"
        >
          {/* Header col */}
          <div>
            <span className="section-number" style={{ display: 'block', marginBottom: '12px' }}>
              03 / reserva de mesa
            </span>
            <h2
              id="reserva-heading"
              ref={headingRef}
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-2xl)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                margin: '0 0 var(--s-md)',
                opacity: 0,
              }}
            >
              reservá tu mesa
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-base)',
                fontWeight: 300,
                color: 'var(--color-muted)',
                maxWidth: '42ch',
                lineHeight: 1.6,
              }}
            >
              Capacidad limitada para mantener la calidad del servicio. Reserva obligatoria para todas las mesas.
            </p>

            {/* Info extra */}
            <div style={{ marginTop: 'var(--s-lg)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: Calendar, text: 'Abierto martes a domingo' },
                { icon: Users, text: 'Máximo 8 personas por reserva' },
                { icon: Clock, text: 'Confirmación en menos de 2hs' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon size={16} strokeWidth={1.5} color="var(--color-process)" />
                  <span
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-sm)',
                      color: 'var(--color-muted)',
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario */}
          <div ref={formRef} style={{ opacity: 0 }}>
            {status === 'success' ? (
              <SuccessState onReset={handleReset} form={form} />
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Grid de campos */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-sm)' }} className="form-grid">

                  {/* Fecha */}
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="booking-date" style={labelBase}>fecha</label>
                    <input
                      id="booking-date"
                      type="date"
                      value={form.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      min={getTodayStr()}
                      max={getMaxDateStr()}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                      style={{
                        ...inputBase,
                        borderColor: errors.date ? '#FF5B5B' : 'var(--color-border)',
                        colorScheme: 'dark',
                      }}
                      onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)' }}
                      onBlur={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.borderColor = errors.date ? '#FF5B5B' : 'var(--color-border)'
                      }}
                    />
                    {errors.date && <p id="date-error" style={errorStyle}>{errors.date}</p>}
                  </div>

                  {/* Personas */}
                  <div>
                    <label htmlFor="booking-guests" style={labelBase}>personas</label>
                    <select
                      id="booking-guests"
                      value={form.guests}
                      onChange={(e) => handleChange('guests', e.target.value)}
                      aria-invalid={!!errors.guests}
                      aria-describedby={errors.guests ? 'guests-error' : undefined}
                      style={{
                        ...inputBase,
                        cursor: 'pointer',
                        borderColor: errors.guests ? '#FF5B5B' : 'var(--color-border)',
                      }}
                      onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)' }}
                      onBlur={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.borderColor = errors.guests ? '#FF5B5B' : 'var(--color-border)'
                      }}
                    >
                      <option value="">— personas</option>
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={n}>{n} {n === '1' ? 'persona' : 'personas'}</option>
                      ))}
                    </select>
                    {errors.guests && <p id="guests-error" style={errorStyle}>{errors.guests}</p>}
                  </div>

                  {/* Turno */}
                  <div>
                    <label htmlFor="booking-shift" style={labelBase}>turno</label>
                    <select
                      id="booking-shift"
                      value={form.shift}
                      onChange={(e) => handleChange('shift', e.target.value)}
                      aria-invalid={!!errors.shift}
                      aria-describedby={errors.shift ? 'shift-error' : undefined}
                      style={{
                        ...inputBase,
                        cursor: 'pointer',
                        borderColor: errors.shift ? '#FF5B5B' : 'var(--color-border)',
                      }}
                      onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)' }}
                      onBlur={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.borderColor = errors.shift ? '#FF5B5B' : 'var(--color-border)'
                      }}
                    >
                      <option value="">— turno</option>
                      {SHIFTS.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    {errors.shift && <p id="shift-error" style={errorStyle}>{errors.shift}</p>}
                  </div>

                  {/* Nombre */}
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="booking-name" style={labelBase}>nombre completo</label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Tu nombre"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      style={{
                        ...inputBase,
                        borderColor: errors.name ? '#FF5B5B' : 'var(--color-border)',
                      }}
                      onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)' }}
                      onBlur={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.borderColor = errors.name ? '#FF5B5B' : 'var(--color-border)'
                      }}
                    />
                    {errors.name && <p id="name-error" style={errorStyle}>{errors.name}</p>}
                  </div>

                  {/* Teléfono */}
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="booking-phone" style={labelBase}>teléfono de contacto</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+54 260..."
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      style={{
                        ...inputBase,
                        borderColor: errors.phone ? '#FF5B5B' : 'var(--color-border)',
                      }}
                      onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)' }}
                      onBlur={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.borderColor = errors.phone ? '#FF5B5B' : 'var(--color-border)'
                      }}
                    />
                    {errors.phone && <p id="phone-error" style={errorStyle}>{errors.phone}</p>}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  style={{
                    marginTop: 'var(--s-md)',
                    width: '100%',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-sm)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 400,
                    background: status === 'loading' ? 'rgba(59,78,252,0.6)' : 'var(--color-process)',
                    color: '#fff',
                    border: 'none',
                    padding: '16px 32px',
                    cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                    minHeight: '52px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (status !== 'loading') {
                      (e.currentTarget as HTMLElement).style.background = '#2F41E0'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (status !== 'loading') {
                      (e.currentTarget as HTMLElement).style.background = 'var(--color-process)'
                    }
                  }}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader size={16} strokeWidth={2} style={{ animation: 'spin 1s linear infinite' }} />
                      procesando...
                    </>
                  ) : (
                    'confirmar reserva'
                  )}
                </button>

                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-xs)',
                    color: 'var(--color-muted)',
                    marginTop: '12px',
                    letterSpacing: '0.05em',
                  }}
                >
                  te confirmaremos la reserva por WhatsApp en menos de 2hs.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        /* Booking: info izquierda + form derecha desde 768px */
        @media (min-width: 768px) {
          .booking-grid { grid-template-columns: 1fr 1.4fr !important; }
        }
        @media (max-width: 479px) {
          .form-grid { grid-template-columns: 1fr !important; }
          .form-grid > div { grid-column: 1 / -1 !important; }
        }
      `}</style>
    </section>
  )
}

function SuccessState({
  onReset,
  form,
}: {
  onReset: () => void
  form: BookingForm
}) {
  const shiftLabel = SHIFTS.find((s) => s.value === form.shift)?.label ?? form.shift

  return (
    <div
      style={{
        border: '1px solid rgba(200,255,0,0.2)',
        background: 'rgba(200,255,0,0.04)',
        padding: 'var(--s-lg)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-sm)',
      }}
      role="status"
      aria-live="polite"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <CheckCircle size={24} strokeWidth={1.5} color="var(--color-result)" />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-sm)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-result)',
          }}
        >
          reserva recibida
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px', marginTop: '8px' }}>
        {[
          { label: 'nombre', value: form.name },
          { label: 'fecha', value: form.date },
          { label: 'turno', value: shiftLabel },
          { label: 'personas', value: form.guests },
        ].map(({ label, value }) => (
          <div key={label}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
                display: 'block',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {label}
            </span>
            <span
              style={{
                fontFamily: 'var(--font)',
                fontSize: 'var(--t-base)',
                color: 'var(--color-text)',
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <p
        style={{
          fontFamily: 'var(--font-sec)',
          fontSize: 'var(--t-sm)',
          fontWeight: 300,
          color: 'var(--color-muted)',
          marginTop: '4px',
          lineHeight: 1.5,
        }}
      >
        Te confirmamos por WhatsApp al {form.phone} en menos de 2hs.
      </p>

      <button
        onClick={onReset}
        style={{
          marginTop: '8px',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--t-xs)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          background: 'none',
          border: '1px solid var(--color-border)',
          color: 'var(--color-muted)',
          padding: '10px 20px',
          cursor: 'pointer',
          alignSelf: 'flex-start',
          minHeight: '44px',
          transition: 'border-color 0.2s, color 0.2s',
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'var(--color-text)'
          el.style.color = 'var(--color-text)'
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.borderColor = 'var(--color-border)'
          el.style.color = 'var(--color-muted)'
        }}
      >
        nueva reserva
      </button>
    </div>
  )
}
