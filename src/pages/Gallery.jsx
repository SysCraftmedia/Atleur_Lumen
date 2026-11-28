import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryCategories, galleryItems } from '../data/galleryData'
import { gsap, prefersReducedMotion } from '../utils/gsapUtils'
import useDialogFocus from '../utils/useDialogFocus'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null)

  const filteredItems = useMemo(() => (
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)
  ), [activeCategory])
  const activeImage = activeLightboxIndex === null ? null : filteredItems[activeLightboxIndex]
  const closeLightbox = () => setActiveLightboxIndex(null)
  const lightboxDialogRef = useDialogFocus(Boolean(activeImage), closeLightbox)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const context = gsap.context(() => {
      gsap.fromTo('.gallery-tile',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.035, ease: 'power2.out' }
      )
    })
    return () => context.revert()
  }, [activeCategory])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (activeLightboxIndex === null) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveLightboxIndex((index) => (index + 1) % filteredItems.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveLightboxIndex((index) => index === 0 ? filteredItems.length - 1 : index - 1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeLightboxIndex, filteredItems.length])

  const moveLightbox = (direction) => {
    setActiveLightboxIndex((index) => (
      direction === 'next'
        ? (index + 1) % filteredItems.length
        : index === 0 ? filteredItems.length - 1 : index - 1
    ))
  }

  return (
    <div className="page-content gallery-page">
      <section className="page-intro">
        <div className="container page-intro-grid">
          <div>
            <span className="eyebrow">A FEW MOMENTS AT LUMEN</span>
            <h1>The journal</h1>
          </div>
          <p>
            A look around the cafe: the quiet before opening, a pastry on the
            counter, coffee passed across the table. Take your time.
          </p>
        </div>
      </section>
      <div className="container">
        <div className="gallery-filters" role="group" aria-label="Filter gallery">
          {galleryCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`gallery-filter${activeCategory === category.id ? ' active' : ''}`}
              onClick={() => {
                setActiveCategory(category.id)
                setActiveLightboxIndex(null)
              }}
              aria-pressed={activeCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <button
              type="button"
              className="gallery-tile"
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              aria-label={`View ${item.title}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="gallery-tile-caption">{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {activeImage && (
        <div
          ref={lightboxDialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          tabIndex={-1}
          onClick={closeLightbox}
        >
          <button type="button" className="dialog-close" onClick={closeLightbox} aria-label="Close gallery image">
            <X size={20} />
          </button>
          <button type="button" className="lightbox-control" onClick={(event) => {
            event.stopPropagation()
            moveLightbox('previous')
          }} aria-label="Previous image">
            <ChevronLeft size={22} />
          </button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.image} alt={activeImage.title} />
            <div className="lightbox-caption">
              <span className="eyebrow">{String(activeLightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}</span>
              <h2>{activeImage.title}</h2>
              <p>{activeImage.description}</p>
            </div>
          </div>
          <button type="button" className="lightbox-control" onClick={(event) => {
            event.stopPropagation()
            moveLightbox('next')
          }} aria-label="Next image">
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  )
}
