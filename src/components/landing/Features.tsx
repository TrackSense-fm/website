import { useInView } from "../../hooks/useInView"
import FeatureCard from "./FeatureCard"
import SectionHeader from "./SectionHeader"

function Features() {
  const features = useInView()

  const featureList = [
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
    {
      heading: "Shared Sessions",
      text: "Listen together in real time. Start a session, invite a friend, and share the queue.",
      badge: "Coming soon"
    },
    {
      heading: "Smart Library",
      text: "Your artists, properly organised. No more duplicates, no more clutter – just your library as it should be.",
      badge: "Coming soon"
    }
  ]

  return (
    <div
      ref={features.ref}
      className="py-16 flex flex-col items-center px-8 gap-4 md:gap-6"
    >
      <div className={`transition-all duration-700 ease-out ${
        features.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}>
        <SectionHeader
          subheading="Features"
          heading="Built for people who actually care about their music"
          description="Not a year-end recap. Not a playlist recommendation. Just your data, always on, always yours."
          className="max-w-2xl mx-auto"
        />
      </div>
      <div className="max-w-[920px] mx-auto">
        <div className="flex">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {featureList.map((f, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ease-out ${
                  features.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: features.inView ? `${i * 75}ms` : '0ms' }}
              >
                <FeatureCard
                  heading={f.heading}
                  text={f.text}
                  badge={f.badge}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Features
