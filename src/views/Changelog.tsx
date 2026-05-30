import { useInView } from '../hooks/useInView'
import SEO from '../components/SEO'

type Change = { type: string; text: string }
type Release = { version: string; date: string; intro?: string; beta?: boolean; latest?: boolean; soon?: boolean; changes: Change[] }

const releases: Release[] = [
  {
    version: "1.2.0",
    date: "",
    beta: true,
    changes: [
      { type: "new", text: "Full app redesign with an updated visual language across every screen." },
      { type: "new", text: "Universal Queue: your queue is now shared across every device signed into your account." },
      { type: "new", text: "Shared Queue: send your queue to a friend for shared playback control." },
      { type: "new", text: "TrackSense is now available on the web at web.tracksense.fm." },
      { type: "new", text: "Remove and reorder songs inside the queue." },
      { type: "new", text: "Tap on a song in the queue to play." },
      { type: "new", text: "Recently Played: jump back into recently played songs, albums, and playlists from home." },
      { type: "new", text: "Artist pages now show a bio pulled from Apple Music, plus your most-played tracks per artist." },
      { type: "new", text: "Album pages now show the full track list with per-song play counts." },
    ]
  },
  {
    version: "1.1.0",
    date: "27 April 2026",
    latest: true,
    changes: [
      // { type: "new", text: "Sessions: Create a session inside TrackSense to listen and get insights about your music." },
      // { type: "new", text: "Sessions can be directly accessed from the currently playing song or a dedicated tab." },
      { type: "new", text: "TrackSense.fm runs in its own environment, independent of the system music player." },
      { type: "new", text: "Search through your library. Can be separated into Songs, Albums, Artists, and Playlists" },
      { type: "new", text: "Settings section added." },
      { type: "new", text: "Access your queue directly from the TrackSense app" },
      { type: "new", text: "Add songs into the queue." },
      { type: "new", text: "Go to Album button in songs." },
      { type: "new", text: "Song Lyrics added, powered by LRCLIB." },
      { type: "new", text: "Song Credits section in songs, powered by Genius." },
      { type: "new", text: "Genre Breakdown chart, split up by plays." },
      { type: "fixed", text: "Sometimes the currently playing song does not update in real time." },
      { type: "fixed", text: "Occasionally Album or Artist could not be accessed from a track." },
      { type: "fixed", text: "App occasionally crashes due to memory usage." },
      { type: "fixed", text: "Now playing screen uses too much power." },
      { type: "improved", text: "Redesigned Pills in Now Playing." },
      { type: "improved", text: "Redesigned Trends card." },
      { type: "improved", text: "Overall app smoothness." },
      { type: "new", text: "Audio Quality card has been added to songs." },
      { type: "improved", text: "Layout changes in Song View. Stats and Insights are now separated, plus a shorter hero section." },
      { type: "improved", text: "Last synced moved into Settings." },
      { type: "new", text: "Sort by Minutes: toggle between play count and minutes listened across all stats views." },
    ]
  },
  {
    version: "1.0.5",
    date: "15 April 2026",
    changes: [
      { type: "improved", text: "Redesigned the ellipsis (…) menu across the app." },
      { type: "improved", text: "Added Liquid Glass to bottom navigation." },
      { type: "improved", text: "Redesigned the Now Playing mini player with Liquid Glass. Added marquee effect for longer text." },
      { type: "fixed", text: "Fixed marquee effect persisting on short text after a longer track title." },
      { type: "fixed", text: "Fixed sorting not working in Top Stats." },
      { type: "new", text: "Added sorting controls to extended Top Stats lists." },
      { type: "new", text: "Sync progress shown step by step, with a completion timestamp when finished." },
      { type: "improved", text: "Improved design consistency across the app." },
    ]
  },
  {
    version: "1.0.4",
    date: "14 April 2026",
    changes: [
      { type: "improved", text: "Now playing screen redesigned to feature bleeding artwork." },
      { type: "improved", text: "Colour scheme in controls on the Now Playing screen switched to inherit colours from artwork." },
      { type: "fixed", text: "Now Playing screen overflowed on some older iPhones." },
    ]
  },
  {
    version: "1.0.3",
    date: "14 April 2026",
    changes: [
      { type: "fixed", text: "Library hours and play count loaders kept spinning for new users." },
      { type: "fixed", text: "Music could not be played if the queue was empty." },
      { type: "improved", text: "Added marquee effect for longer text in Now Playing screen." },
      { type: "improved", text: "Updated Playlist view with colour-coded graphs and consistent design language." },
      { type: "improved", text: "Increased the size of the progress bar in the Mini Player." },
      { type: "improved", text: "Design consistency across the app." },
      { type: "fixed", text: "Fixed blank Now Playing screen on first launch." },
    ]
  },
  {
    version: "1.0.2",
    date: "11 April 2026",
    changes: [
      { type: "improved", text: "Onboarding flow redesigned to use separation of processes for better error handling." },
      { type: "improved", text: "Graphs are now smoother, with one continuous graph displaying a 7 day window." },
      { type: "improved", text: "Milestones are now bar graphs. Trophies have been removed." },
      { type: "new", text: "Horizontal graphs for track plays in Albums and Playlists." },
      { type: "new", text: "Automatic cloud syncing whenever the stats view is launched." },
      { type: "fixed", text: "Could not recognise active Apple Music subscriptions for some users." },
      { type: "improved", text: "Removed vertical bar graphs as the x-axis was too crammed to be readable." },
    ]
  },
  {
    version: "1.0.1",
    date: "9 April 2026",
    changes: [
      { type: "fixed", text: "Errors displayed are vague and non-descriptive." },
      { type: "fixed", text: "Unresponsive Get Started button." },
      { type: "fixed", text: "Trends displaying incorrect consistency for 0 plays." },
    ]
  },
  {
    version: "1.0.0",
    date: "26 March 2026",
    intro: "Initial release. TrackSense is now available on the App Store.",
    changes: [
      { type: "new", text: "Play counts, top tracks, and total listening time for your Apple Music library." },
      { type: "new", text: "Library Totals: see your total plays, total hours, and the combined length of your entire library." },
      { type: "new", text: "See the date you added any song to your library." },
      { type: "new", text: "Last played date shown on every song and album." },
      { type: "new", text: "Deep dive into any song, album, artist, or playlist." },
      { type: "new", text: "History tracking with cloud sync to follow how your listening changes over time." },
      { type: "new", text: "Trends, milestones, graphs, and a full library browser." },
      { type: "new", text: "Now Playing screen with shuffle and repeat controls." },
      { type: "new", text: "Stats at a Glance: access the current song's stats directly from the Now Playing screen." },
      { type: "new", text: "Top Artists: rank your favourite artists by total plays or total minutes listened." },
      { type: "new", text: "Dolby Atmos and spatial audio supported out of the box." },
      { type: "new", text: "AirPlay support: stream to any AirPlay-compatible device without leaving the app." },
      { type: "new", text: "Add items to an existing playlist or create a new one directly from TrackSense." },
      { type: "new", text: "Play Next or Add to Queue directly from TrackSense." },
    ]
  }
]

const typeStyles: Record<string, string> = {
  new:      "bg-violet-500/20 text-violet-300",
  improved: "bg-amber-500/20 text-amber-300",
  fixed:    "bg-green-500/20 text-green-300",
}

const typeLabel: Record<string, string> = {
  new:      "New",
  improved: "Improved",
  fixed:    "Fixed",
}

function Changelog() {
  const content = useInView()

  return (
    <>
      <SEO
        title="Changelog – TrackSense"
        description="Every TrackSense release, documented. See what's new, improved, and fixed in the latest versions of the app."
        canonical="https://tracksense.fm/changelog"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Updates</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">Changelog</h1>
          <p className="text-base font-normal text-white/50">What's new in TrackSense. Every release, documented.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 pt-12 pb-20">
        <div
          ref={content.ref}
          className={`max-w-2xl mx-auto transition-all duration-700 ease-out ${
            content.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[calc(0.875rem-0.5px)] top-2 bottom-2 w-px bg-white/10" />

            <div className="space-y-12 text-left">
              {releases.map((release, i) => (
                <div key={i} className="flex gap-6">
                  {/* Dot */}
                  <div className="flex-shrink-0 w-7 flex flex-col items-center mt-[7px]">
                    <div className={`w-3.5 h-3.5 rounded-full border-2 border-white/50 ${i === 0 ? 'bg-white' : 'bg-[#151420]'}`} />
                  </div>

                  {/* Entry */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-xl font-bold text-white tracking-tight">v{release.version}</span>
                      {release.beta && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-violet-500/20 text-violet-300">Beta</span>
                      )}
                      {release.latest && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-green-500/20 text-green-300">Latest</span>
                      )}
                      {release.soon && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">Coming Soon</span>
                      )}
                      <span className="text-sm tracking-tight text-white/40">{release.date}</span>
                    </div>
                    {release.intro && (
                      <p className="text-white/60 text-sm/6 tracking-tight mb-4">{release.intro}</p>
                    )}
                    <ul className="space-y-3">
                      {release.changes.map((change, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full mt-0.5 flex-shrink-0 ${typeStyles[change.type]}`}>
                            {typeLabel[change.type]}
                          </span>
                          <p className="text-white/60 text-sm/7 tracking-tight">{change.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Changelog
