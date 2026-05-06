import { useInView } from '../hooks/useInView'
import SEO from '../components/SEO'

const sections = [
  {
    title: "What I collect",
    body: "When you use TrackSense, I collect your Apple Music listening history (play counts, songs, albums, artists), an anonymous user ID to keep your data tied to your account, and basic usage data such as how you interact with the app and crash reports. I do not collect your name, email address, or any other personally identifying information."
  },
  {
    title: "How I use your data",
    body: "Your listening data is synced to Firebase, Google's cloud platform, so your stats are always available across sessions. This data is anonymised, and nothing stored can be traced back to you personally beyond your anonymous user ID. Usage data helps me understand how people use TrackSense so I can make it better."
  },
  {
    title: "Third parties",
    body: "TrackSense uses Apple Music to access your listening history and Firebase (Google) for cloud storage, database, and authentication. I don't sell, share, or trade your data with any other third parties."
  },
  {
    title: "Data storage",
    body: "Your data is stored in Firebase Realtime Database, hosted by Google. Firebase Auth is used to manage your account securely. I do not store any identifying information that can be tied back to you. I take reasonable steps to protect your data, but no method of storage is 100% secure."
  },
  {
    title: "Cookies",
    body: "The TrackSense.fm website uses minimal cookies, just the basics needed to keep the site running smoothly. I don't use cookies to track you across other websites or serve you ads. Cookies don't apply to the app itself, which uses Firebase for data storage instead."
  },
  {
    title: "Your rights",
    body: "You can delete your data at any time by deleting the app. If you'd like your cloud data and account permanently removed, email me at russ@tracksense.fm and I'll take care of it promptly. If you're based in the EU, you have additional rights under GDPR including the right to access, correct, or delete your data."
  },
  {
    title: "Children",
    body: "TrackSense is not directed at children under 13. I don't knowingly collect data from anyone under 13."
  },
  {
    title: "Changes",
    body: "If I update this policy, the date at the top of this page will reflect when it was last changed. You can choose to stop using the app any time you disagree with this policy. No hard feelings."
  }
]

function Privacy() {
  const content = useInView()

  return (
    <>
      <SEO
        title="Privacy Policy – TrackSense"
        description="Read how TrackSense handles your Apple Music data. No personal info collected, no data sold. Full transparency."
        canonical="https://tracksense.fm/privacy"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Legal</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">Privacy Policy</h1>
          <p className="text-base font-normal text-white/50">No legal jargon. Just plain English.</p>
          <p className="text-white/30 text-xs tracking-tight">Updated 31 March 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 pt-10 pb-16">
        <div
          ref={content.ref}
          className={`max-w-[920px] mx-auto flex flex-col md:flex-row gap-12 transition-all duration-700 ease-out ${
            content.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Written by</p>
              <p className="text-white text-sm font-medium">Russ</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">I built TrackSense. I care about your privacy. This page is my promise.</p>
            </div>
            <div className="border-t border-white/10 pt-5 flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Questions?</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">Email me at</p>
              <a href="mailto:russ@tracksense.fm" className="text-white text-sm font-medium hover:text-white/70 transition-colors">
                russ@tracksense.fm
              </a>
            </div>
          </div>

          {/* Sections */}
          <div className="flex-1 flex flex-col gap-10 text-left">
            {sections.map((section, i) => (
              <div key={i} className="flex flex-col gap-2 border-b border-white/10 pb-10 last:border-0 last:pb-0">
                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="text-lg font-bold text-white tracking-tight">{section.title}</h2>
                <p className="text-white/60 text-sm leading-7 tracking-tight">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Privacy
