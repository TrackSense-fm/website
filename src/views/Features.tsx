import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import CTA from '../components/landing/CTA'
import SEO from '../components/SEO'
import NowPlaying from '../assets/screenshots/NowPlaying.png'
import StatsView from '../assets/screenshots/StatsView.png'
import LibraryView from '../assets/screenshots/LibraryView.png'
import ActiveSessionView from '../assets/screenshots/ActiveSessionView.png'

type Feature = { heading: string; text: string; badge?: string }
type Section = {
  tag: string
  heading: string
  description: string
  image: string | null
  imageAlt: string | null
  badge?: string
  features: Feature[]
}

const sections: Section[] = [
  {
    tag: "Library",
    heading: "Your entire library, finally organized.",
    description: "Browse songs, albums, artists, and playlists in one place. Search in real time, jump back to recent listens, and manage your library without leaving the app.",
    image: LibraryView,
    imageAlt: "TrackSense library view",
    features: [
      { heading: "Cross-Device", text: "Your library, recently played, and playlists stay in sync across every device you use TrackSense on." },
      { heading: "Browse Everything", text: "Songs, Albums, Artists, and Playlists in grid and list views with counts shown for every section." },
      { heading: "Smart Search", text: "Real-time search across your entire library with filter tabs for Songs, Albums, Artists, and Playlists." },
      { heading: "Recently Played", text: "Jump back in with quick access to recently played songs, albums, and playlists right from home." },
      { heading: "Playlist Management", text: "Add songs to your Apple Music playlists directly from TrackSense." },
      { heading: "Artist Details", text: "Artist bio pulled from Apple Music, plus your most-played tracks per artist." },
      { heading: "Album Details", text: "Full track list with per-song play counts right on the album page." },
      { heading: "Library Addition Dates", text: "See exactly when you added any song to your library." },
      { heading: "Last Played", text: "Every song and album shows the date you last listened." },
    ]
  },
  {
    tag: "Player",
    heading: "The player Apple Music was always missing.",
    description: "A completely redesigned music player built for people who actually listen. Dolby Atmos, lyrics, full queue control, and artwork that fills the screen.",
    image: NowPlaying,
    imageAlt: "TrackSense now playing screen",
    features: [
      { heading: "Universal Queue", text: "Your queue is shared across every TrackSense app signed into your account. Start on one device, pick up on another." },
      { heading: "Share Your Queue", text: "Send your queue to a friend and let them add songs, skip tracks, and control playback remotely." },
      { heading: "Stats at a Glance", text: "See the current song's play count and your listening history without leaving the player." },
      { heading: "Song Credits", text: "See who wrote, produced, and performed every track, powered by Genius." },
      { heading: "Lyrics", text: "Synced lyrics powered by LRCLIB, always in sync with what's playing." },
      { heading: "Queue Management", text: "Add, remove, and reorder songs in your queue directly from the player." },
      { heading: "Dolby Atmos", text: "Spatial audio support out of the box. Hear your music the way it was mastered." },
      { heading: "AirPlay", text: "Stream to any AirPlay-compatible device without leaving the app." },
      { heading: "Audio Quality", text: "Format badges surface Lossless, Hi-Res Lossless, and Dolby Atmos at a glance." },
      { heading: "Playback Controls", text: "Play, shuffle, and track your progress with elapsed and remaining time always visible." },
    ]
  },
  {
    tag: "Stats",
    heading: "Your music, finally quantified.",
    description: "See exactly how many times you've played that song. Play counts, milestones, history tracking, and deep dives into every corner of your library.",
    image: StatsView,
    imageAlt: "TrackSense stats view",
    features: [
      { heading: "Play Counts", text: "Hours played, total plays, top songs, albums, and artists, all visible the moment you open the app." },
      { heading: "Milestones", text: "See how many songs have crossed 25, 50, 100, 500 or 1,000 plays. Your rarest listens, surfaced." },
      { heading: "History Tracking", text: "Your stats sync to the cloud so you can track how your listening changes over time." },
      { heading: "Deep Dive", text: "Tap any song to see its full play history, how it ranks in your library, and when you last listened." },
      { heading: "Genre Map", text: "A visual breakdown of your listening across every genre in your library." },
      { heading: "Top Artists", text: "Rank your favourite artists by total plays or total minutes listened." },
      { heading: "Library Totals", text: "Total plays, total hours, and the full combined length of your entire library." },
      { heading: "Sort by Minutes", text: "Toggle between play count and minutes listened to see your stats from a different angle." },
      { heading: "Auto Sync", text: "Optionally sync your stats to the cloud every time the app launches, no manual step needed." },
      { heading: "Manual Sync", text: "Tap once to push your latest listening data to the cloud whenever you want." },
      { heading: "Sync Progress", text: "Watch your data sync in real time with step-by-step progress feedback and a completion timestamp." },
      { heading: "Cross-Device", text: "Generate a share code to pull your stats onto any other device signed into your account." },
    ]
  },
  {
    tag: "Sessions",
    heading: "A listening session built around you.",
    description: "Start a session from any song, take control of the queue, and see exactly how long you've been listening. Every session is logged so nothing is forgotten.",
    image: ActiveSessionView,
    imageAlt: "TrackSense active session view",
    badge: "Coming soon",
    features: [
      { heading: "Cross-Device Sessions", text: "Start a session on one device and continue it on another, queue and all.", badge: "Coming soon" },
      { heading: "Start a Session", text: "Begin a guided listening session from any song in your library with one tap.", badge: "Coming soon" },
      { heading: "Session Queue", text: "View, reorder, and remove songs in your session queue in real time.", badge: "Coming soon" },
      { heading: "Live Tracking", text: "See your session duration and current track at a glance while listening.", badge: "Coming soon" },
      { heading: "Session History", text: "Review your past listening sessions and what you played.", badge: "Coming soon" },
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
      { heading: "Cross-Device", text: "Everything you share is available on all your devices the moment it's posted.", badge: "Coming soon" },
      { heading: "Share Your Queue", text: "Send your current queue to a friend so they can play it on their own device.", badge: "Coming soon" },
      { heading: "Shared Sessions", text: "Listen together in real time. Start a session, invite a friend, and share the queue.", badge: "Coming soon" },
      { heading: "Activity Feed", text: "See what your friends are listening to, right now.", badge: "Coming soon" },
      { heading: "Share to Stories", text: "Share your now playing card directly to Instagram and other platforms.", badge: "Coming soon" },
    ]
  }
]

const VISIBLE_COUNT = 6

function FeatureSection({ section }: { section: Section }) {
  const anim = useInView()
  const [expanded, setExpanded] = useState(false)
  const extraRef = useRef<HTMLDivElement>(null)
  const [extraHeight, setExtraHeight] = useState(0)
  const featureCols = 'grid-cols-2 md:grid-cols-3'
  const hasMore = section.features.length > VISIBLE_COUNT

  useEffect(() => {
    if (!extraRef.current) return
    const measure = () => setExtraHeight(extraRef.current?.scrollHeight ?? 0)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(extraRef.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="py-10 px-8 border-t border-white/10">
      <div
        ref={anim.ref}
        className={`max-w-[920px] mx-auto flex flex-col md:flex-row gap-3 items-end transition-all duration-700 ease-out ${
          anim.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex-1 flex flex-col min-w-0">
          <div className="rounded-3xl bg-white/5 p-8 flex flex-col gap-3">
            <p className="text-white/50 text-xs uppercase tracking-widest font-bold">{section.tag}</p>
            <h2 className="text-2xl font-bold text-white tracking-tight leading-snug">{section.heading}</h2>
            <p className="text-sm font-normal text-white/50 leading-6">{section.description}</p>
            {section.badge && (
              <span className="mt-4 mx-auto text-xs font-normal px-3 py-1 rounded-full bg-white/10 text-white/60">{section.badge}</span>
            )}
          </div>

          <div className={`grid ${featureCols} gap-3 mt-3`}>
            {section.features.slice(0, VISIBLE_COUNT).map((f, i) => (
              <div
                key={i}
                className={`rounded-3xl bg-white/5 px-5 py-5 flex flex-col gap-1 transition-all duration-700 ease-out ${
                  anim.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: anim.inView ? `${i * 60}ms` : '0ms' }}
              >
                <p className="text-white font-bold text-sm tracking-tight text-center">{f.heading}</p>
                <p className="text-white/50 text-xs leading-5 text-center flex-1">{f.text}</p>
                {f.badge && (
                  <span className="mt-4 mx-auto text-xs font-normal px-2 py-0.5 rounded-full bg-white/10 text-white/60">{f.badge}</span>
                )}
              </div>
            ))}
          </div>

          {hasMore && (
            <div
              style={{ maxHeight: expanded ? extraHeight : 0 }}
              className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
            >
              <div ref={extraRef} className={`grid ${featureCols} gap-3 pt-3`}>
                {section.features.slice(VISIBLE_COUNT).map((f, i) => (
                  <div
                    key={i}
                    className="rounded-3xl bg-white/5 px-5 py-5 flex flex-col gap-1"
                  >
                    <p className="text-white font-bold text-sm tracking-tight text-center">{f.heading}</p>
                    <p className="text-white/50 text-xs leading-5 text-center flex-1">{f.text}</p>
                    {f.badge && (
                      <span className="mt-4 mx-auto text-xs font-normal px-2 py-0.5 rounded-full bg-white/10 text-white/60">{f.badge}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasMore && (
            <button
              onClick={() => setExpanded(e => !e)}
              className="mt-3 self-start flex items-center gap-1 text-sm font-normal text-white/40 hover:text-white/70 transition-colors duration-200 cursor-pointer"
            >
              {expanded ? 'Show less' : `Show ${section.features.length - VISIBLE_COUNT} more`}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )}
        </div>

        {section.image && (
          <img src={section.image} alt={section.imageAlt ?? ''} className="w-80 mx-auto md:mx-0 md:w-64 rounded-3xl shadow-2xl shrink-0 md:self-start" />
        )}
      </div>
    </div>
  )
}

const STICKY_OFFSET = 112 // navbar (~68px) + tab bar (~44px)

function Features() {
  const hero = useInView()
  const [activeSection, setActiveSection] = useState(sections[0].tag)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>(Array(sections.length).fill(null))

  useEffect(() => {
    const observers = sectionRefs.current.map((el, i) => {
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(sections[i].tag) },
        { rootMargin: '-20% 0px -70% 0px' }
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollToSection = (tag: string) => {
    const idx = sections.findIndex(s => s.tag === tag)
    const el = sectionRefs.current[idx]
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <SEO
        title="Features – TrackSense"
        description="A redesigned player, real listening stats, shared sessions, and more. Everything Apple Music should have been."
        canonical="https://tracksense.fm/features"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-10 flex flex-col items-center text-center">
        <div
          ref={hero.ref}
          className={`flex flex-col gap-4 max-w-2xl mx-auto transition-all duration-700 ease-out ${
            hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Features</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">Built for people who actually care about their music</h1>
          <p className="text-base md:text-lg font-normal text-white/50">A complete Apple Music experience, everything the stock app should have been.</p>
          <Link to="/changelog" className="text-sm text-white/40 hover:text-white/70 transition-colors tracking-tight">See what's new →</Link>
        </div>
      </div>

      {/* Sticky tab bar */}
      <div className="sticky top-[68px] z-40 bg-[#151420]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[920px] mx-auto px-8 pt-4 pb-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max mx-auto w-fit">
            {sections.map(s => (
              <button
                key={s.tag}
                onClick={() => scrollToSection(s.tag)}
                className={`px-4 py-1.5 text-sm font-semibold whitespace-nowrap rounded-full transition-colors duration-200 cursor-pointer ${
                  activeSection === s.tag
                    ? 'bg-white/15 text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {s.tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sections */}
      {sections.map((section, i) => (
        <div key={section.tag} ref={el => { sectionRefs.current[i] = el }}>
          <FeatureSection section={section} />
        </div>
      ))}

      <CTA />
    </>
  )
}

export default Features
