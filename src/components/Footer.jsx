import { useState } from 'react'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email || !email.includes('@') || !email.includes('.')) {
      setMessage('Please enter a valid email address.')
      return
    }
    setMessage('Thanks for your interest. Newsletter signup is not connected in this preview.')
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="eyebrow">ATELIER LUMEN</span>
            <h2>Make room for a slower morning.</h2>
            <p>
              Coffee made with care, something warm from the oven, and a seat
              for however your day is going.
            </p>
          </div>
          <div className="newsletter">
            <span className="eyebrow">A note from the cafe</span>
            <p>Occasional menus, seasonal bakes and little things happening at Lumen.</p>
            <form onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                aria-label="Email address for cafe notes"
              />
              <button type="submit" className="button button-primary">
                Sign me up <ArrowRight size={15} />
              </button>
            </form>
            {message && <div className="newsletter-message" role="status">{message}</div>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} Atelier Lumen</span>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/menu">Menu</Link>
            <Link to="/about">Our story</Link>
            <Link to="/gallery">Journal</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <button className="icon-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
