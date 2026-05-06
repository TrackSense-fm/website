import { useInView } from "../../hooks/useInView"
import FeatureCard from "./FeatureCard"
import SectionHeader from "./SectionHeader"

function Features() {
  const features = useInView()

  const featureList = [
    {
      heading: "Redesigned Player",
      text: "Dolby Atmos, lyrics, queue management, and artwork that bleeds edge to edge. The player Apple Music was always missing."
    },
    {
      heading: "Listening Stats",
      text: "Play counts, milestones, and history tracking. See exactly how much you love (or overplay) your music."
    },
    {
      heading: "Full Library Browser",
      text: "Every artist, album, song, and playlist — counted, sorted, and searchable. Includes songs you've never played."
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
      id="features"
      ref={features.ref}
      className="py-16 flex flex-col items-center px-8 gap-4 md:gap-6"
    >
      <div className={`transition-all duration-700 ease-out ${
        features.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}>
        <SectionHeader
          subheading="Features"
          heading="Built for people who actually care about their music"
          description="A complete Apple Music experience — everything the stock app should have been."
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
