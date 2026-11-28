
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../utils/gsapUtils'

import houseFilter from '../assets/img/house filter.webp'
import butterCroissant from "../assets/img/Butter Croissant.webp";
import espressoBar from '../assets/img/espresso bar.webp'
import coffeeFlight from '../assets/img/coffee flight.webp'
import cappuccino from '../assets/img/Cappuccino.webp'

const approach = [
  {
    title: 'Thoughtfully sourced',
    detail:
      'We seek out distinctive coffees with character, quality and a sense of place. Each selection is chosen to bring something worth discovering to your cup.',
    image: coffeeFlight,
    alt: 'Specialty coffee tasting selection'
  },
  {
    title: 'Made with intention',
    detail:
      'Every cup deserves attention. From carefully prepared espresso to freshly baked pastries, we focus on the little details that make each visit memorable.',
    image: butterCroissant,
    alt: 'Freshly baked butter croissant'
  },
  {
    title: 'A space to belong',
    detail:
      'Whether you are stopping by for a quick coffee or settling in for the afternoon, Lumen is a place to slow down, feel welcome and enjoy the moment.',
    image: espressoBar,
    alt: 'Coffee prepared at the espresso bar'
  }
]

export default function About({ onOpenReservation }) {
  const [activeStep, setActiveStep] = useState(0)

  const pageRef = useRef(null)
  const imageRef = useRef(null)
  const heroImageRef = useRef(null)
  const tabRefs = useRef([])

  const selected = approach[activeStep]

  // PREMIUM PAGE ANIMATIONS
  useEffect(() => {
    if (prefersReducedMotion()) return

    const context = gsap.context(() => {
      const hero = gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      })

      // Hero text entrance
      hero
        .from('.about-hero .eyebrow', {
          y: 18,
          opacity: 0,
          duration: 0.7
        })
        .from(
          '.about-hero h1',
          {
            y: 65,
            opacity: 0,
            duration: 1.1,
            ease: 'power4.out'
          },
          '-=0.35'
        )
        .from(
          '.about-hero p',
          {
            y: 25,
            opacity: 0,
            duration: 0.8
          },
          '-=0.55'
        )
        .from(
          '.about-hero .button',
          {
            y: 18,
            opacity: 0,
            duration: 0.7
          },
          '-=0.45'
        )

      // Cinematic hero image reveal
      hero.fromTo(
        heroImageRef.current,
        {
          clipPath: 'inset(12% 0 12% 0)',
          opacity: 0
        },
        {
          clipPath: 'inset(0% 0 0% 0)',
          opacity: 1,
          duration: 1.4,
          ease: 'power3.inOut'
        },
        '-=1.1'
      )
      hero.fromTo(
        heroImageRef.current.querySelector('img'),
        { scale: 1.12 },
        { scale: 1, duration: 1.4, ease: 'power3.inOut' },
        '<'
      )

      // Scroll reveal elements
      gsap.utils.toArray('.reveal-child').forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 45,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true
            }
          }
        )
      })

      // Approach heading entrance
      gsap.from('.craft-section .section-heading > *', {
        y: 35,
        opacity: 0,
        stagger: 0.16,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.craft-section',
          start: 'top 75%',
          once: true
        }
      })

      // Staggered approach tabs
      gsap.from('.craft-tab', {
        x: -25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.craft-tabs',
          start: 'top 85%',
          once: true
        }
      })

      // Subtle hero image parallax
      if (heroImageRef.current) {
        gsap.to(heroImageRef.current.querySelector('img'), {
          yPercent: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      // Approach image parallax
      const craftImage = document.querySelector(
        '.craft-feature img'
      )

      if (craftImage) {
        gsap.to(craftImage, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.craft-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      // Team image subtle reveal
      gsap.from('.about-team-photo img', {
        scale: 1.15,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-team-section',
          start: 'top 80%',
          once: true
        }
      })

      // Final CTA entrance
      gsap.from('.about-end h2', {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-end',
          start: 'top 82%',
          once: true
        }
      })

      gsap.from('.about-end > div', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-end',
          start: 'top 82%',
          once: true
        }
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  // APPROACH IMAGE TRANSITION
  useEffect(() => {
    if (prefersReducedMotion() || !imageRef.current) return

    const context = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        {
          opacity: 0,
          scale: 1.045,
          y: 18,
          clipPath: 'inset(3% 0 3% 0)'
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          clipPath: 'inset(0% 0 0% 0)',
          duration: 0.75,
          ease: 'power3.out'
        }
      )

      gsap.fromTo(
        '.craft-feature-copy > *',
        {
          opacity: 0,
          y: 18
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out'
        }
      )
    }, pageRef)

    return () => context.revert()
  }, [activeStep])

  // ACCESSIBLE KEYBOARD NAVIGATION
  const handleTabKeyDown = (event, index) => {
    let nextIndex = index

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = (index + 1) % approach.length
        break

      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = (index - 1 + approach.length) % approach.length
        break

      case 'Home':
        nextIndex = 0
        break

      case 'End':
        nextIndex = approach.length - 1
        break

      default:
        return
    }

    event.preventDefault()
    setActiveStep(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div ref={pageRef} className="page-content about-page">

      {/* ABOUT HERO */}
      <section className="container about-hero">

        <div className="about-hero-copy">
          <span className="eyebrow">OUR STORY</span>

          <h1>
            A little more care in every cup.
          </h1>

          <p>
            Atelier Lumen is a neighbourhood café built around good coffee,
            thoughtful food and the pleasure of slowing down. From carefully
            selected beans to freshly made favourites, everything has a
            purpose — and a little extra care.
          </p>

          <button
            type="button"
            className="button button-primary"
            onClick={() => onOpenReservation?.()}
          >
            Plan a visit
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={heroImageRef}
          className="image-frame about-hero-photo"
        >
          <img
            src={houseFilter}
            alt="Freshly brewed specialty coffee"
            fetchPriority="high"
          />
        </div>

      </section>

      {/* OUR APPROACH */}
      <section className="container craft-section">

        <div className="craft-layout">

          <div className="craft-intro reveal-child">
            <span className="eyebrow">THE LUMEN APPROACH</span>

            <div className="section-heading">
              <h2>Good things take thoughtful choices.</h2>

              <p>
                Discover the little things that make the Lumen experience
                what it is.
              </p>
            </div>

            <div
              className="craft-tabs"
              role="tablist"
              aria-label="Our approach"
              aria-orientation="vertical"
            >
              {approach.map((item, index) => (
                <button
                  type="button"
                  key={item.title}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  id={`approach-tab-${index}`}
                  role="tab"
                  aria-controls="approach-panel"
                  aria-selected={activeStep === index}
                  tabIndex={activeStep === index ? 0 : -1}
                  className={`craft-tab ${
                    activeStep === index ? 'active' : ''
                  }`}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(event) =>
                    handleTabKeyDown(event, index)
                  }
                >
                  <span>{item.title}</span>
                  <span>0{index + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            id="approach-panel"
            className="craft-feature reveal-child"
            role="tabpanel"
            aria-labelledby={`approach-tab-${activeStep}`}
            tabIndex={0}
          >
            <img
              ref={imageRef}
              src={selected.image}
              alt={selected.alt}
              loading="lazy"
            />

            <div className="craft-feature-copy" aria-live="polite">
              <span className="eyebrow">
                0{activeStep + 1} / 03
              </span>

              <h3>{selected.title}</h3>

              <p>{selected.detail}</p>
            </div>
          </div>

        </div>

      </section>

      {/* PEOPLE & HOSPITALITY */}
      <section className="about-team-section">

        <div className="container about-team">

          <div className="about-team-photo reveal-child">
            <img
              src={cappuccino}
              alt="Freshly prepared cappuccino"
              loading="lazy"
            />
          </div>

          <div className="about-team-copy reveal-child">
            <span className="eyebrow">THE PEOPLE BEHIND LUMEN</span>

            <h2>Made with care. Shared with warmth.</h2>

            <p>
              Great coffee brings people together, but genuine hospitality
              makes them return. We believe in remembering the little things,
              welcoming every guest and making even an ordinary visit feel
              like time well spent.
            </p>
          </div>

        </div>

      </section>

    </div>
  )
}
