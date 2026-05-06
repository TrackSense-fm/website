import { useInView } from '../hooks/useInView'
import CTA from '../components/landing/CTA'
import FeatureCard from '../components/landing/FeatureCard'
import SEO from '../components/SEO'
import NowPlaying from '../assets/NowPlaying.png'
import StatsView from '../assets/StatsView.png'

const sections = [
  {
    tag: "Player",
    heading: "The player Apple Music was always missing.",
    description: "A completely redesigned music player built for people who actually listen. Dolby Atmos, lyrics, full queue control, and artwork that fills the screen.",
    image: NowPlaying,
    imageAlt: "TrackSense now playing screen",
    features: [
      { heading: "Dolby Atmos", text: "Spatial audio support out of the box. Hear your music the way it was mastered." },
      { heading: "Lyrics", text: "Synced lyrics powered by LRCLIB, always in sync with what's playing." },
      { heading: "Queue Management", text: "Add, remove, and reorder songs in your queue directly from the player." },
      { heading: "Song Credits", text: "See who wrote, produced, and performed every track, powered by Genius." },
    ]
  },
  {
    tag: "Stats",
    heading: "Your music, finally quantified.",
    description: "See exactly how many times you've played that song. Play counts, milestones, history tracking, and deep dives into every corner of your library.",
    image: StatsView,
    imageAlt: "TrackSense stats view",
    features: [
      { heading: "Play Counts", text: "Hours played, total plays, top songs, albums, and artists — all visible the moment you open the app." },
      { heading: "Milestones", text: "See how many songs have crossed 25, 50, 100, 500 or 1,000 plays. Your rarest listens, surfaced." },
      { heading: "History Tracking", text: "Your stats sync to the cloud so you can track how your listening changes over time." },
      { heading: "Deep Dive", text: "Tap any song to see its full play history, how it ranks in your library, and when you last listened." },
    ]
  },
  {
    tag: "Sharing",
    heading: "Music sounds better together.",
    description: "Share what you're listening to, listen in sync with friends, and see what the people you follow are playing.",
    image: null,
    imageAlt: null,
    badge: "Coming soon",
    features: [
      { heading: "Shared Sessions", text: "Listen together in real time. Start a session, invite a friend, and share the queue.", badge: "Coming soon" },
      { heading: "Activity Feed", text: "See what your friends are listening to, right now.", badge: "Coming soon" },
      { heading: "Share to Stories", text: "Share your now playing card directly to Instagram and other platforms.", badge: "Coming soon" },
    ]
  }
]

function FeatureSection({ section, index }: { section: typeof sections[0], index: number }) {
  const showcase = useInView()
  const cards = useInView()
  const imageLeft = index % 2 === 0

  return (
    <div className="border-t border-white/10">
      {/* Showcase */}
      <div
        ref={showcase.ref}
        className={`py-20 px-8 flex flex-col ${imageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 max-w-[920px] mx-auto transition-all duration-700 ease-out ${
          showcase.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Text */}
        <div className="flex flex-col gap-4 flex-1 text-center md:text-left">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">{section.tag}</p>
          <h2 className="text-3xl/10 font-bold text-white tracking-tight">{section.heading}</h2>
          <p className="text-base font-normal text-white/50 leading-7">{section.description}</p>
          {section.badge && (
            <span className="inline-block self-center md:self-start text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-white/60">{section.badge}</span>
          )}
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center">
          {section.image ? (
            <img src={section.image} alt={section.imageAlt ?? ''} className="w-56 md:w-64 rounded-3xl shadow-2xl" />
          ) : (
            <div className="w-56 md:w-64 aspect-[9/19] rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
              <p className="text-white/20 text-sm">Screenshot coming soon</p>
            </div>
          )}
        </div>
      </div>

      {/* Feature cards */}
      <div
        ref={cards.ref}
        className="pb-20 px-8"
      >
        <div className="max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {section.features.map((f, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ease-out ${
                cards.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: cards.inView ? `${i * 75}ms` : '0ms' }}
            >
              <FeatureCard heading={f.heading} text={f.text} badge={f.badge} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Features() {
  const hero = useInView()

  return (
    <>
      <SEO
        title="Features – TrackSense"
        description="A redesigned player, real listening stats, shared sessions, and more. Everything Apple Music should have been."
        canonical="https://tracksense.fm/features"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div
          ref={hero.ref}
          className={`flex flex-col gap-4 max-w-2xl mx-auto transition-all duration-700 ease-out ${
            hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Features</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">Built for people who actually care about their music</h1>
          <p className="text-base md:text-lg font-normal text-white/50">A complete Apple Music experience — everything the stock app should have been.</p>
        </div>
      </div>

      {/* Sections */}
      {sections.map((section, i) => (
        <FeatureSection key={section.tag} section={section} index={i} />
      ))}

      <CTA />
    </>
  )
}

export default Features
