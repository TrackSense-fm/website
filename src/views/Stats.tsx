import { useInView } from '../hooks/useInView'
import AppStoreButton from '../components/AppStoreButton'
import CTA from '../components/landing/CTA'
import Carousel from '../components/landing/Carousel'
import FeatureCard from '../components/landing/FeatureCard'
import SectionHeader from '../components/landing/SectionHeader'
import SEO from '../components/SEO'

const statsFeatures = [
  {
    heading: "Stats at a glance",
    text: "Hours played, total plays, top songs, albums and artists – all visible the moment you open the app."
  },
  {
    heading: "Milestones",
    text: "See how many songs have crossed 25, 50, 100, 500 or 1,000 plays. Your rarest listens, surfaced."
  },
  {
    heading: "History tracking",
    text: "Your stats sync to the cloud so you can track how your listening changes over time."
  },
  {
    heading: "Deep dive per song",
    text: "Tap any song to see its full play history, how it ranks in your library, and when you last listened."
  },
  {
    heading: "Full library breakdown",
    text: "Artists, albums, songs, playlists – all counted, all sortable. Includes songs you've never played."
  },
]

function Stats() {
  const hero = useInView()
  const features = useInView()

  return (
    <>
      <SEO
        title="Listening Stats – TrackSense"
        description="See exactly how many times you've played your Apple Music songs. Play counts, top tracks, milestones, and listening history – always on."
        canonical="https://tracksense.fm/stats"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div
          ref={hero.ref}
          className={`flex flex-col gap-6 max-w-2xl mx-auto transition-all duration-700 ease-out ${
            hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex flex-col gap-4">
            <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Listening Stats</p>
            <h1 className="text-4xl/12 tracking-tight font-bold text-white">You've played that song way more times than you'd like to admit.</h1>
            <p className="text-white/70 text-lg tracking-tight">TrackSense shows you exactly how many.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <AppStoreButton className="h-14" />
            <p className="text-white/50 text-sm tracking-tight">Requires Apple Music · iPhone only · Free</p>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <Carousel />

      {/* Stats features */}
      <div
        ref={features.ref}
        className="py-16 flex flex-col items-center px-8 gap-4 md:gap-6"
      >
        <div className={`transition-all duration-700 ease-out ${
          features.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <SectionHeader
            subheading="What you get"
            heading="Every stat that matters"
            description="Not a year-end recap. Not a playlist recommendation. Just your data, always on, always yours."
            className="max-w-2xl mx-auto"
          />
        </div>
        <div className="max-w-[920px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {statsFeatures.map((f, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ease-out ${
                  features.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: features.inView ? `${i * 75}ms` : '0ms' }}
              >
                <FeatureCard heading={f.heading} text={f.text} badge={undefined} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTA />
    </>
  )
}

export default Stats
