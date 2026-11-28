import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ChevronDown, Clock3, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import cafeImage from '../assets/img/contact-hero.png'
import tastingImage from '../assets/img/coffee flight.webp'

const faqs = [
  {
    q: 'Can I book a table ahead?',
    a: 'You can send a visit request using our booking form. The details are saved in this preview only; please contact the cafe directly to confirm a real reservation.'
  },
  {
    q: 'Does the menu change?',
    a: 'The menu is designed around the seasons, with familiar favourites alongside rotating coffees and bakes.'
  },
  {
    q: 'Can I ask about ingredients or allergens?',
    a: 'Of course. Send us a note before your visit and we’ll be glad to help with the information available.'
  },
  {
    q: 'Where can I find the address and opening times?',
    a: 'The cafe’s confirmed address and opening hours have not been provided for this site yet. Please check with the cafe before setting out.'
  }
]

const contactDetails = [
  {
    icon: Mail,
    title: 'Send a note',
    detail: 'Use the message form below',
    status: 'Inbox connection not yet configured'
  },
  {
    icon: MapPin,
    title: 'Find the café',
    detail: 'Address to be confirmed',
    status: 'Location details coming soon'
  },
  {
    icon: Clock3,
    title: 'Plan your visit',
    detail: 'Opening hours to be confirmed',
    status: 'Please check back before visiting'
  }
]

export default function Contact({ onOpenReservation }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'general', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const nameInputRef = useRef(null)
  const emailInputRef = useRef(null)
  const messageInputRef = useRef(null)

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const validate = () => {
    const email = formData.email.trim()
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (formData.message.trim().length < 10) nextErrors.message = 'Please write at least 10 characters.'
    setErrors(nextErrors)

    const firstInvalid = nextErrors.name
      ? nameInputRef
      : nextErrors.email
        ? emailInputRef
        : nextErrors.message
          ? messageInputRef
          : null
    firstInvalid?.current?.focus()
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const startAnotherNote = () => {
    setSubmitted(false)
    setFormData({ name: '', email: '', subject: 'general', message: '' })
    setErrors({})
  }

  return (
    <div className="page-content contact-page">
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <div className="contact-hero-copy">
            <span className="eyebrow">A NOTE TO ATELIER LUMEN</span>
            <h1>Good things begin <em>with hello.</em></h1>
            <p>
              A question about the menu, a visit you’re dreaming up, or simply
              a passing thought — we’d love to hear what’s on your mind.
            </p>
            <a className="contact-scroll-link" href="#contact-form">
              <span>Write us a note</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <span className="contact-hero-index">A LITTLE MORE HUMAN, A LITTLE MORE LUMEN</span>
          </div>
          <figure className="contact-hero-image">
            <img src={cafeImage} alt="A warm café table with a latte and fresh flowers" fetchPriority="high" />
            <figcaption>
              <span>ATELIER LUMEN</span>
              <span>Make room for a slower moment.</span>
            </figcaption>
            <span className="contact-image-number" aria-hidden="true">01</span>
          </figure>
        </div>
      </section>

      <section className="contact-information">
        <div className="container contact-information-inner">
          <div className="contact-information-intro">
            <span className="eyebrow">A FEW USEFUL DETAILS</span>
            <h2>Consider this your open door.</h2>
            <figure className="contact-tasting-image">
              <img src={tastingImage} alt="A selection of coffees arranged for a tasting" loading="lazy" />
              <figcaption>
                <span>THE LUMEN RITUAL</span>
                <span>Good coffee is better unhurried.</span>
              </figcaption>
            </figure>
          </div>
          <div className="contact-information-content">
            <p className="contact-information-lede">
              We’re gathering the practical details now. Until they’re confirmed,
              here’s the best way to get in touch and plan ahead.
            </p>
            <div className="contact-detail-list">
              {contactDetails.map(({ icon: Icon, title, detail, status }, index) => (
                <article className="contact-detail" key={title}>
                  <span className="contact-detail-index">0{index + 1}</span>
                  <span className="contact-detail-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.5} /></span>
                  <div className="contact-detail-copy">
                    <h3>{title}</h3>
                    <p>{detail}</p>
                    <span>{status}</span>
                  </div>
               </article>
              ))}
            </div>
            <p className="contact-information-note">
              We haven’t published an address, phone number, email address, or
              opening hours yet. We’ll share them here once they’re confirmed.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-conversation" aria-label="Send a message and find answers">
        <div className="container contact-conversation-inner">
          <section className="contact-form-panel" id="contact-form">
            {!submitted ? (
              <>
                <span className="eyebrow">THE CONVERSATION STARTS HERE</span>
                <h2>Leave us a little note.</h2>
                <p className="contact-form-intro">
                  A few details help us understand what you’re looking for.
                  Fields marked with an asterisk are required.
                </p>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="contact-form-grid">
                    <div className="contact-field">
                      <label htmlFor="contact-name">Your name <span>*</span></label>
                      <input
                        id="contact-name"
                        ref={nameInputRef}
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(event) => updateField('name', event.target.value)}
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      />
                      {errors.name && <span id="contact-name-error" className="contact-field-error" role="alert">{errors.name}</span>}
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-email">Email address <span>*</span></label>
                      <input
                        id="contact-email"
                        ref={emailInputRef}
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(event) => updateField('email', event.target.value)}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      />
                      {errors.email && <span id="contact-email-error" className="contact-field-error" role="alert">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-subject">What’s on your mind?</label>
                    <select id="contact-subject" value={formData.subject} onChange={(event) => updateField('subject', event.target.value)}>
                      <option value="general">A general question</option>
                      <option value="visit">Planning a visit</option>
                      <option value="menu">The menu or ingredients</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-message">Your message <span>*</span></label>
                    <textarea
                      id="contact-message"
                      ref={messageInputRef}
                      value={formData.message}
                      onChange={(event) => updateField('message', event.target.value)}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    />
                    {errors.message && <span id="contact-message-error" className="contact-field-error" role="alert">{errors.message}</span>}
                  </div>
                  <div className="contact-submit-row">
                    <button type="submit" className="button button-primary">
                      Prepare your note <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <span>This preview does not send messages yet.</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="contact-form-success" role="status" aria-live="polite">
                <span className="eyebrow">THANK YOU, {formData.name.toUpperCase()}</span>
                <h2>Your note is prepared, not sent.</h2>
                <p>
                  This preview isn’t connected to an inbox yet, so your message
                  hasn’t been delivered. Connect the form before launch.
                </p>
                <button type="button" className="button button-outline" onClick={startAnotherNote}>
                  Write another note
                </button>
              </div>
            )}
          </section>

          <aside className="contact-faq">
            <span className="eyebrow">A FEW QUICK ANSWERS</span>
            <h2>Before you visit.</h2>
            <p className="contact-faq-intro">The little things worth knowing before you make a plan.</p>
            <div className="contact-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div className="contact-faq-item" key={faq.q}>
                    <button
                      type="button"
                      id={`faq-question-${index}`}
                      className="contact-faq-question"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`contact-faq-chevron${isOpen ? ' is-open' : ''}`} size={17} aria-hidden="true" />
                    </button>
                    <div
                      id={`faq-answer-${index}`}
                      className="contact-faq-answer"
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div><p>{faq.a}</p></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </aside>
        </div>
      </section>

   
    </div>
  )
}
