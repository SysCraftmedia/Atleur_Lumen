import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Check, X } from 'lucide-react'
import useDialogFocus from '../utils/useDialogFocus'

const toDateInputValue = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const tomorrow = () => {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return toDateInputValue(date)
}

const initialForm = () => ({
  experience: 'table',
  date: tomorrow(),
  time: '10:00',
  guests: '2',
  name: '',
  email: '',
  phone: '',
  notes: ''
})

const experiences = [
  { id: 'table', title: 'A table', description: 'Settle in for a coffee or something to eat.' },
  { id: 'tasting', title: 'Coffee tasting', description: 'Try a few coffees and find a new favourite.' },
  { id: 'takeaway', title: 'A quick stop', description: 'Let us know when you’re planning to swing by.' }
]

export default function ReservationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [bookingCode, setBookingCode] = useState('')
  const successRef = useRef(null)

  const closeAndReset = () => {
    setFormData(initialForm())
    setErrors({})
    setIsSubmitted(false)
    onClose()
  }
  const dialogRef = useDialogFocus(isOpen, closeAndReset)

  useEffect(() => {
    if (isSubmitted) successRef.current?.focus()
  }, [isSubmitted])

  if (!isOpen) return null

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.phone.trim()) nextErrors.phone = 'Please enter a phone number.'
    if (!formData.date) nextErrors.date = 'Please choose a date.'
    else if (formData.date < tomorrow()) nextErrors.date = 'Please choose tomorrow or a later date.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    setBookingCode(`LM-${Math.floor(1000 + Math.random() * 9000)}`)
    setIsSubmitted(true)
  }

  return (
    <div className="overlay" onClick={closeAndReset}>
      <section
        className="modal-panel"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={closeAndReset} aria-label="Close visit request">
          <X size={19} />
        </button>
        {!isSubmitted ? (
          <>
            <span className="eyebrow">A PLACE AT THE TABLE</span>
            <h2 id="reservation-title">Plan a visit</h2>
            <p>Share a few details and we’ll make a note of your request.</p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="reservation-options" role="group" aria-label="What are you planning?">
                {experiences.map((experience) => (
                  <button
                    type="button"
                    key={experience.id}
                    className={`reservation-option${formData.experience === experience.id ? ' active' : ''}`}
                    aria-pressed={formData.experience === experience.id}
                    onClick={() => setFormData({ ...formData, experience: experience.id })}
                  >
                    <strong>{experience.title}</strong>
                    <span className="reservation-option-description">
                      {experience.description}
                    </span>
                  </button>
                ))}
              </div>
              <div className="modal-form-grid">
                <div className="form-field">
                  <label htmlFor="reserve-date">Date *</label>
                  <input id="reserve-date" data-dialog-autofocus type="date" min={tomorrow()} value={formData.date} onChange={(event) => setFormData({ ...formData, date: event.target.value })} required aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'reserve-date-error' : undefined} />
                  {errors.date && <span className="field-error" id="reserve-date-error" role="alert">{errors.date}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="reserve-time">Approximate time</label>
                  <select id="reserve-time" value={formData.time} onChange={(event) => setFormData({ ...formData, time: event.target.value })}>
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="reserve-guests">Guests</label>
                  <select id="reserve-guests" value={formData.guests} onChange={(event) => setFormData({ ...formData, guests: event.target.value })}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                      <option key={number} value={number}>{number} {number === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="reserve-name">Your name *</label>
                  <input id="reserve-name" autoComplete="name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'reserve-name-error' : undefined} />
                  {errors.name && <span className="field-error" id="reserve-name-error" role="alert">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="reserve-email">Email address *</label>
                  <input id="reserve-email" type="email" autoComplete="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'reserve-email-error' : undefined} />
                  {errors.email && <span className="field-error" id="reserve-email-error" role="alert">{errors.email}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="reserve-phone">Phone number *</label>
                  <input id="reserve-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={(event) => setFormData({ ...formData, phone: event.target.value })} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'reserve-phone-error' : undefined} />
                  {errors.phone && <span className="field-error" id="reserve-phone-error" role="alert">{errors.phone}</span>}
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="reserve-notes">Anything else? (optional)</label>
                <textarea id="reserve-notes" rows="3" value={formData.notes} onChange={(event) => setFormData({ ...formData, notes: event.target.value })} />
              </div>
              <button type="submit" className="button button-primary">
                <CalendarDays size={15} /> Send visit request
              </button>
              <p className="reservation-preview-note">
                This preview doesn’t send or confirm real reservations.
              </p>
            </form>
          </>
        ) : (
          <div className="reservation-success" ref={successRef} role="status" tabIndex={-1}>
            <Check size={30} />
            <span className="eyebrow reservation-success-label">REQUEST NOTED</span>
            <h2 id="reservation-title">Thanks, {formData.name}.</h2>
            <p>
              Your visit request for {formData.date} around {formData.time} is ready.
              Reference: <strong>{bookingCode}</strong>. This preview does not
              deliver or confirm bookings.
            </p>
            <button className="button button-primary" onClick={closeAndReset}>Close</button>
          </div>
        )}
      </section>
    </div>
  )
}
