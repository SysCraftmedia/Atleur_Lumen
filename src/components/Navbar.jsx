import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CalendarDays, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Our Story', path: '/about' },
  { name: 'Journal', path: '/gallery' },
  { name: 'Contact', path: '/contact' }
]

export default function Navbar({ onOpenReservation, onOpenCart, cartCount = 0 }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileToggleRef = useRef(null)
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const menu = mobileMenuRef.current
    document.body.style.overflow = 'hidden'
    menu?.querySelector('a[href]')?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileMenuOpen(false)
        mobileToggleRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !menu) return
      const focusable = Array.from(menu.querySelectorAll('a[href], button:not([disabled])'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [mobileMenuOpen])

  const closeMobileMenu = () => {
    if (!mobileMenuOpen) return
    setMobileMenuOpen(false)
    window.requestAnimationFrame(() => mobileToggleRef.current?.focus())
  }

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Link to="/" className="brand-lockup" aria-label="Atelier Lumen home" onClick={closeMobileMenu}>
            <span className="brand-wordmark" aria-hidden="true">
              <span className="brand-prefix">ATELIER</span>
              <span className="brand-name">LUMEN</span>
            </span>
            <span className="brand-caption">COFFEE<br />KITCHEN</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="icon-button bag-button" onClick={onOpenCart} aria-label={`Open tasting box${cartCount ? `, ${cartCount} items` : ''}`}>
              <ShoppingBag size={18} strokeWidth={1.6} />
              {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
            <button className="button button-primary nav-cta" onClick={onOpenReservation}>
              <CalendarDays size={15} strokeWidth={1.7} />
              Visit us
            </button>
            <button
              className="mobile-toggle"
              ref={mobileToggleRef}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>
      </header>

      <div ref={mobileMenuRef} className={`mobile-menu${mobileMenuOpen ? ' is-open' : ''}`} aria-hidden={!mobileMenuOpen} inert={!mobileMenuOpen}>
        <nav className="mobile-menu-links" aria-label="Mobile navigation">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMobileMenu}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-bottom">
          <button
            className="button button-primary"
            onClick={() => {
              setMobileMenuOpen(false)
              mobileToggleRef.current?.focus()
              onOpenReservation()
            }}
          >
            <CalendarDays size={16} /> Plan a visit
          </button>
          <span className="micro-label muted">A good cup, and a little time.</span>
        </div>
      </div>
    </>
  )
}
