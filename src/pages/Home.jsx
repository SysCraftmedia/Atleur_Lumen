import { useEffect, useRef } from 'react'
import {
  ArrowRight,
  Clock3,
  Coffee,
  Croissant,
  Sprout,
  Utensils
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { menuItems } from '../data/menuData'
import { gsap, prefersReducedMotion } from '../utils/gsapUtils'
import heroPhoto from '../assets/img/hero.png'

const photos = {
  hero: heroPhoto,
  story: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=85',
  counter: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1100&q=85',
  pastry: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85'
}

const craftNotes = [
  { type: 'coffee', label: 'Thoughtful coffee', detail: 'Brewed with care' },
  { type: 'bakery', label: 'Daily baking', detail: 'Made in small batches' },
  { type: 'organic', label: 'Seasonal produce', detail: 'Closer to the source' },
  { type: 'food', label: 'Good food', detail: 'Easy, generous plates' }
]
function CraftIllustration({ type }) {
  const illustrations = {
    coffee: Coffee,
    bakery: Croissant,
    organic: Sprout,
    food: Utensils
  }

  const Icon = illustrations[type]

  return (
    <Icon
      className="craft-illustration"
      size={30}
      strokeWidth={1.35}
      aria-hidden="true"
    />
  )
}

export default function Home({ onOpenReservation, onAddToCart }) {
  const pageRef = useRef(null)
  const heroPhotoRef = useRef(null)
  const coffeeItems = menuItems.filter((item) =>
    ['single-origin', 'espresso-craft'].includes(item.category) && item.isSignature
  ).slice(0, 3)
  const kitchenItems = menuItems.filter((item) => item.category === 'viennoiserie').slice(0, 2)
  const kitchenLead = menuItems.find((item) => item.category === 'kitchen-brunch')
  const favourites = menuItems.filter((item) => item.isSignature).slice(0, 3)

 useEffect(() => {
  const cleanupCraftCards = []

  const context = gsap.context(() => {
         gsap.from('.hero-reveal', {
        opacity: 0,
        y: 18,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out'
      })
      gsap.from(heroPhotoRef.current, {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: 'power2.out'
      })
      gsap.utils.toArray('.reveal-child').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 18,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true
          }
        })
      })
      gsap.utils.toArray('.home-image-reveal').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(5% 0 5% 0)',
          opacity: 0.82,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true
          }
        })
      })
      gsap.to(heroPhotoRef.current, {
        yPercent: 2.5,
        ease: 'none',
        scrollTrigger: {
          trigger: heroPhotoRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7
        }
      })
      
  
      // Craft Notes - Interactive 3D Tilt
      const craftCards = gsap.utils.toArray('.craft-note')

      craftCards.forEach((card) => {
        const handleMouseMove = (e) => {
          const rect = card.getBoundingClientRect()

          const x = (e.clientX - rect.left) / rect.width
          const y = (e.clientY - rect.top) / rect.height

          const rotateY = (x - 0.5) * 16
          const rotateX = (0.5 - y) * 16

          gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            y: -7,
            scale: 1.03,
            transformPerspective: 900,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: true
          })
        }

        const handleMouseLeave = () => {
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            overwrite: true
          })
        }

        card.addEventListener('mousemove', handleMouseMove)
        card.addEventListener('mouseleave', handleMouseLeave)

  cleanupCraftCards.push(() => {
  card.removeEventListener('mousemove', handleMouseMove)
  card.removeEventListener('mouseleave', handleMouseLeave)
})
      })

    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div ref={pageRef} className="page-content home-page">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow hero-reveal">ATELIER LUMEN · COFFEE & KITCHEN</span>
          <h1 id="home-title" className="display-heading hero-reveal">
            A bright spot<br /><em>in your day.</em>
          </h1>
          <p className="hero-reveal">
            Thoughtful coffee, something fresh from the oven, and room to stay
            awhile. Come as you are; we’ll put the kettle on.
          </p>
          <div className="hero-actions hero-reveal">
            <Link to="/menu" className="button button-primary">
              See what’s on <ArrowRight size={16} />
            </Link>
            <button className="button button-outline" onClick={onOpenReservation}>
              Plan a visit
            </button>
          </div>
          <div className="hero-note hero-reveal">Good coffee. Warm pastry. No hurry.</div>
        </div>
        <figure className="hero-photo" ref={heroPhotoRef}>
          <div className="hero-photo-frame home-image-reveal">
            <img src={photos.hero} alt="Coffee and a table beside the cafe’s bright windows" fetchPriority="high" />
          </div>
          <figcaption className="hero-photo-caption">
          </figcaption>
        </figure>
      </section>

      <section className="intro-strip container reveal-section">
        <h2 className="reveal-child">Made for everyday rituals, and the occasional long lunch.</h2>
        <p className="reveal-child">
          At Lumen, the little things matter: a well-pulled espresso, a flaky
          pastry still warm, a table by the window. We keep the menu seasonal
          and the welcome easy.
        </p>
        <div className="craft-notes reveal-child" aria-label="What we make at Atelier Lumen">
          {craftNotes.map((note) => (
            <div className="craft-note" key={note.type}>
              <CraftIllustration type={note.type} />
              <span>{note.label}</span>
              <small>{note.detail}</small>
            </div>
          ))}
        </div>
      </section>

      

<section className="menu-feature coffee-collection">
  <div className="container">
    <div className="feature-head">
      <div className="section-heading reveal-child">
        <span className="eyebrow">THE ART OF COFFEE</span>

        <h2>
          Made to be <em>savored.</em>
        </h2>

        <p>
          A considered collection of coffees, each with its own
          character, crafted for your everyday ritual.
        </p>
      </div>

      <Link to="/menu" className="text-link reveal-child">
        Discover the menu
      </Link>
    </div>

    <div className="featured-items coffee-items">
      {coffeeItems.map((item, index) => (
        <article
          className={`featured-item coffee-item coffee-item-${index + 1} reveal-child`}
          key={item.id}
        >
          <div className="featured-image home-image-reveal">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
            />

            <span className="coffee-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="featured-details">
            <h3>{item.name}</h3>
            <span>Rs. {item.price}</span>
          </div>

          <p>{item.description}</p>

          <button
            className="text-action"
            onClick={() => onAddToCart(item)}
          >
            Add to tasting box
          </button>
        </article>
      ))}
    </div>
  </div>
</section>



      <section className="kitchen-feature">
        <div className="container kitchen-layout">
          <div className="kitchen-lead reveal-child">
            <div className="kitchen-image home-image-reveal">
              <img src={kitchenLead.image} alt={kitchenLead.name} loading="lazy" />
              <span className="kitchen-image-note">Made fresh, every morning</span>
            </div>
            <div className="kitchen-lead-copy">
              <span className="eyebrow">FROM OUR KITCHEN</span>
              <h3>{kitchenLead.name}</h3>
              <p>{kitchenLead.description}</p>
              <button className="text-link text-button-link" onClick={() => onAddToCart(kitchenLead)}>
                Add to tasting box <ArrowRight size={15} />
              </button>
            </div>
          </div>
          <div className="kitchen-copy reveal-child">
            <span className="eyebrow">BAKED HERE, SHARED HERE</span>
            <h2>Fresh From<br /><em>Our Kitchen</em></h2>
            <p>
              Small-batch bakes, good butter, and a little something warm
              waiting on the counter. Made slowly, enjoyed whenever.
            </p>
            <div className="kitchen-list">
              {kitchenItems.map((item) => (
                <article className="kitchen-list-item" key={item.id}>
                  <div className="kitchen-list-image home-image-reveal">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>
                  <div>
                    <div className="featured-details">
                      <h3>{item.name}</h3>
                      <span>Rs. {item.price}</span>
                    </div>
                    <p>{item.description}</p>
                    <button className="text-action" onClick={() => onAddToCart(item)}>Add to tasting box</button>
                  </div>
                </article>
              ))}
            </div>
            <Link to="/menu" className="text-link kitchen-menu-link">See the full menu <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
 
    
    </div>
  )
}
