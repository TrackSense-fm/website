import { useState, useEffect } from 'react'
import type { ImageMetadata } from 'astro'
import screenshot1 from '../../assets/screenshots/carousel/phone1.png'
import screenshot2 from '../../assets/screenshots/carousel/phone2.png'
import screenshot3 from '../../assets/screenshots/carousel/phone3.png'
import screenshot4 from '../../assets/screenshots/carousel/phone4.png'
import screenshot5 from '../../assets/screenshots/carousel/phone5.png'
import screenshot6 from '../../assets/screenshots/carousel/phone6.png'
import { useInView } from '../../hooks/useInView'
import SectionHeader from './SectionHeader'

const screenshots: { image: ImageMetadata; heading: string; description: string }[] = [
  {
    image: screenshot1,
    heading: "Make sense of your music",
    description: "See exactly how many hours you've spent listening. Your entire music journey, laid out in front of you."
  },
  {
    image: screenshot2,
    heading: "Your listening milestones, always available",
    description: "See how many songs you've played and how have you been with key milestones."
  },
  {
    image: screenshot3,
    heading: "A player built for music lovers",
    description: "A completely redesigned music player with Dolby Atmos support, lyrics, queue management and more."
  },
  {
    image: screenshot4,
    heading: "Obsessed with a song?",
    description: "See exactly how many times you've played it, and how your listening has changed over time."
  },
  {
    image: screenshot5,
    heading: "...or an album?",
    description: "Deep dive into every album in your library with per-track play counts and listening history."
  },
  {
    image: screenshot6,
    heading: "...or an artist?",
    description: "See all your favourite artists ranked by how much you've actually listened to them."
  },
]

function Carousel() {
  const [active, setActive] = useState(0)
  const [touchStart, setTouchStart] = useState(0)

  // Animations
  const [textVisible, setTextVisible] = useState(true)
  const [sectionVisible, setSectionVisible] = useState(false)

  const prev = () => setActive(i => Math.max(i - 1, 0))
  const next = () => setActive(i => Math.min(i + 1, screenshots.length - 1))

  const current = screenshots[active]
  const carousel = useInView()

  // When active slide changes, fade text out then back in
  useEffect(() => {
    setTextVisible(false)
    const timer = setTimeout(() => setTextVisible(true), 200)
    return () => clearTimeout(timer)
  }, [active])

  // Trigger section entrance animation when scrolled into view
  useEffect(() => {
    if (carousel.inView) setSectionVisible(true)
  }, [carousel.inView])

  // Helper that returns transform values based on distance from active slide
  const getSlideStyle = (i: number) => {
    const diff = i - active
    const absDiff = Math.abs(diff)

    if (absDiff === 0) return { scale: 1, opacity: 1, zIndex: 10 }
    if (absDiff === 1) return { scale: 0.88, opacity: 0.5, zIndex: 5 }
    if (absDiff === 2) return { scale: 0.78, opacity: 0.25, zIndex: 1 }
    return { scale: 0.7, opacity: 0, zIndex: 0 }
  }

  return (
    <div
      ref={carousel.ref}
      className={`py-16 bg-white/[0.03] flex flex-col items-center px-8 gap-4 md:gap-6 transition-all duration-700 ease-out ${
        sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className={`transition-all duration-700 ease-out delay-150 ${
        sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <SectionHeader
          subheading="See it in action"
          heading="Everything you want to know about your listening"
          description={undefined}
          className="max-w-2xl mx-auto"
        />
      </div>
      <div className='flex items-center md:gap-6 w-full'>
        {/* Prev button */}
        <button
          onClick={prev}
          disabled={active === 0}
          className="w-0 md:min-w-10 md:w-10 h-10 ml-6 md:ml-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white disabled:opacity-20 hover:bg-white/15 transition-all invisible md:visible"
        >
          ←
        </button>

        {/* View */}
        <div className="flex flex-col items-center safe-area mx-auto gap-4 overflow-x-hidden">
          {/* Top — image */}
          {/* Image container fades + slides up after section with longer delay */}
          <div
            className={`relative flex items-center justify-center w-full transition-all duration-700 ease-out delay-300 ${
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ height: '540px' }}
            onTouchStart={e => setTouchStart(e.touches[0].clientX)}
            onTouchEnd={e => {
              const diff = touchStart - e.changedTouches[0].clientX
              if (diff > 50) next()
              if (diff < -50) prev()
            }}
          >
            {screenshots.map((s, i) => {
              const style = getSlideStyle(i)
              const offset = (i - active) * 180

              return (
                <img
                  key={i}
                  src={s.image.src}
                  alt={s.heading}
                  // ✅ ADDED: clicking a side slide jumps directly to it
                  onClick={() => setActive(i)}
                  className="absolute rounded-3xl transition-all duration-500 cursor-pointer"
                  style={{
                    width: '260px',
                    transform: `translateX(${offset}px) scale(${style.scale})`,
                    opacity: style.opacity,
                    zIndex: style.zIndex,
                  }}
                />
            )
          })}
          </div>

          {/* Bottom — text */}
          <div
            className={`mb-2 flex-1 flex flex-col items-center gap-2 transition-all duration-700 ease-out delay-500 ${
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <h2
              className={`text-lg font-medium text-white leading-tight tracking-tight text-center transition-all duration-200 ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {current.heading}
            </h2>
          </div>
        </div>

        {/* Next button */}
        <button
          onClick={next}
          disabled={active === screenshots.length - 1}
          className="w-0 md:min-w-10 md:w-10 h-10 mr-6 md:mr-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white disabled:opacity-20 hover:bg-white/15 transition-all invisible md:visible"
        >
          →
        </button>
      </div>

      {/* Controls */}
      <div
        className={`flex flex-col gap-4 transition-all duration-700 ease-out delay-700 ${
          sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {/* Dot indicators */}
        <div className="flex gap-2">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-6 h-2.5 bg-white'
                  : 'w-2.5 h-2.5 bg-white opacity-20 hover:opacity-40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Carousel