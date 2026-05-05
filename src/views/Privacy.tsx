import ArchDivider from '../components/ArchDivider'
import SEO from '../components/SEO'

function Privacy() {
  const sections = [
    {
      title: "What I collect",
      content: (
        <>
          <p className="text-gray-600 mb-3">When you use TrackSense, I collect:</p>
          <ul className="space-y-2 mb-3">
            {[
              "Your Apple Music listening history (play counts, songs, albums, artists)",
              "An anonymous user ID to keep your data tied to your account",
              "Basic usage data (how you interact with the app, crash reports)"
            ].map((item, i) => (
              <li key={i} className="flex gap-2 items-start text-gray-600 text-sm">
                <span className="w-1.5 h-1.5 rounded-full ts-bg-purple mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-600 text-sm">I do not collect your name, email address, or any other personal identifying information.</p>
        </>
      )
    },
    {
      title: "How I use your data",
      content: (
        <>
          <p className="text-gray-600 text-sm mb-3">Your listening data is synced to Firebase, Google's cloud platform, so your stats are always available across sessions. This data is anonymised. Nothing stored can be traced back to you personally beyond your anonymous user ID.</p>
          <p className="text-gray-600 text-sm">Usage data helps me understand how people use TrackSense so I can make it better.</p>
        </>
      )
    },
    {
      title: "Third parties",
      content: (
        <>
          <p className="text-gray-600 text-sm mb-3">TrackSense uses the following third party services:</p>
          <div className="space-y-2 mb-3">
            {[
              { name: "Apple Music", desc: "to access your listening history.", link: "https://www.apple.com/legal/privacy/", linkText: "Apple's Privacy Policy" },
              { name: "Firebase (Google)", desc: "for cloud storage, database, and authentication.", link: "https://policies.google.com/privacy", linkText: "Google's Privacy Policy" }
            ].map((item, i) => (
              <div key={i} className="bg-[#31326F]/5 rounded-xl p-4 flex gap-3 items-start">
                <span className="w-1.5 h-1.5 rounded-full ts-bg-purple mt-1.5 flex-shrink-0" />
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">{item.name}</span> – {item.desc}{" "}
                  <a href={item.link} className="ts-purple underline">{item.linkText}</a>
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm">I don't sell, share, or trade your data with any other third parties.</p>
        </>
      )
    },
    {
      title: "Data storage",
      content: (
        <>
          <div className="bg-[#31326F]/5 rounded-xl px-4 py-3 flex gap-3 items-start mb-3">
            <p className="text-sm ts-purple font-medium">I do not store any identifying information that can be tied back to you.</p>
          </div>
          <p className="text-gray-600 text-sm">Your data is stored in Firebase Realtime Database, hosted by Google. Firebase Auth is used to manage your account securely. I take reasonable steps to protect your data, but no method of storage is 100% secure.</p>
        </>
      )
    },
    {
      title: "Cookies",
      content: (
        <>
          <p className="text-gray-600 text-sm mb-3">The TrackSense.fm website uses minimal cookies, just the basics needed to keep the site running smoothly. I don't use cookies to track you across other websites or serve you ads.</p>
          <p className="text-gray-600 text-sm">If you're using the app itself, cookies don't apply. The app uses Firebase for data storage instead.</p>
        </>
      )
    },
    {
      title: "Your rights",
      content: (
        <>
          <p className="text-gray-600 text-sm mb-3">You can delete your data at any time by deleting the app. If you'd like your cloud data and account permanently removed, contact me at <a href="mailto:russ@tracksense.fm" className="ts-purple underline">russ@tracksense.fm</a> and I'll take care of it promptly.</p>
          <p className="text-gray-600 text-sm">If you're based in the EU, you have additional rights under GDPR including the right to access, correct, or delete your data. Just reach out and I'll help.</p>
        </>
      )
    },
    {
      title: "Children",
      content: (
        <p className="text-gray-600 text-sm">TrackSense is not directed at children under 13. I don't knowingly collect data from anyone under 13.</p>
      )
    },
    {
      title: "Changes",
      content: (
        <>
          <p className="text-gray-600 text-sm mb-3">If I update this policy, I'll keep you posted about the changes. The date on top will reflect when the policy was last updated.</p>
          <p className="text-gray-600 text-sm">You can choose to stop using the app any time you disagree with this privacy policy. No hard feelings.</p>
        </>
      )
    }
  ]

  return (
    <>
      <SEO
        title="Privacy Policy – TrackSense"
        description="Read how TrackSense handles your Apple Music data. No personal info collected, no data sold. Full transparency."
        canonical="https://tracksense.fm/privacy"
      />
      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-24">
        <div className="max-w-2xl mx-auto text-left space-y-4">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Legal</p>
          <h1 className="text-4xl/11 font-bold text-white tracking-tight">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Updated 31 March 2026</p>
          <div className="border-t border-white/15 pt-5 space-y-2">
            <p className="text-white/80 text-sm/7">Hi! I'm Russ. I built TrackSense.fm to explore music listening insights better.</p>
            <p className="text-white/80 text-sm/7">I want to be upfront about what data I collect and why. No legal jargon, just plain English.</p>
          </div>
        </div>
      </div>

      {/* Arch transition */}
      <div className="relative z-10 mt-[-60px]">
        <ArchDivider />

        {/* Content */}
        <div className="bg-white px-8 pt-12 pb-20 text-left">
          <div className="max-w-2xl mx-auto">
            <div className="space-y-10">
              {sections.map((section, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full ts-bg-purple flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h2 className="text-lg font-bold ts-purple mb-3 tracking-tight">{section.title}</h2>
                    {section.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="ts-bg-purple px-8 pt-16 pb-24 text-left">
        <div className="max-w-2xl mx-auto space-y-3">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Contact</p>
          <p className="text-white/80 text-sm/7">Questions about this policy? Email me at{" "}
            <a href="mailto:russ@tracksense.fm" className="text-white font-semibold underline">russ@tracksense.fm</a>
            {" "}and I'll get back to you.
          </p>
          <p className="text-white/40 text-sm pt-2">– Russ</p>
        </div>
      </div>
    </>
  )
}

export default Privacy
