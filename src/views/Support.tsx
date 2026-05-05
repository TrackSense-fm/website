import ArchDivider from '../components/ArchDivider'
import SEO from '../components/SEO'

function Support() {
  const topics = [
    {
      question: "My play counts aren't updating",
      answer: "Your play counts update automatically from Apple Music. If your history or insights aren't up to date, tap Sync. This uploads your latest data to the cloud, which is what powers your listening history and insights."
    },
    {
      question: "The app says I need an Apple Music subscription",
      answer: "TrackSense reads your listening history directly from Apple Music. An active Apple Music subscription is required to access this data."
    },
    {
      question: "My stats look wrong or incomplete",
      answer: "Apple Music only tracks plays made while the app is active, so plays from other sources or older history may not be included. Try syncing again and give it a moment to process."
    },
    {
      question: "I want to delete my data",
      answer: "Deleting the app removes all local data. To permanently delete your cloud data and account, email me at russ@tracksense.fm and I'll handle it promptly."
    },
    {
      question: "The app crashed or something isn't working",
      answer: "Try force-quitting and reopening the app. If the issue persists, email me with a description of what happened and I'll look into it."
    }
  ]

  return (
    <>
      <SEO
        title="Support – TrackSense"
        description="Need help with TrackSense? Find answers to common questions about play counts, syncing, Apple Music, and data privacy."
        canonical="https://tracksense.fm/support"
      />
      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-24">
        <div className="max-w-2xl mx-auto text-left space-y-4">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Help</p>
          <h1 className="text-4xl/11 font-bold text-white tracking-tight">Support</h1>
          <div className="border-t border-white/15 pt-5">
            <p className="text-white/80 text-sm/7">Having trouble with TrackSense? Check the common questions below, or reach out directly and I'll get back to you.</p>
          </div>
        </div>
      </div>

      {/* Arch transition */}
      <div className="relative z-10 mt-[-60px]">
        <ArchDivider />

        {/* Content */}
        <div className="bg-white px-8 pt-12 pb-20 text-left">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-widest font-bold text-[#31326F]/40 mb-8">Common questions</p>
            <div className="space-y-8">
              {topics.map((topic, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full ts-bg-purple flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h2 className="text-base font-bold ts-purple mb-2 tracking-tight">{topic.question}</h2>
                    <p className="text-gray-600 text-sm/7">{topic.answer}</p>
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
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Still stuck?</p>
          <h2 className="text-2xl font-bold text-white tracking-tight">Get in touch</h2>
          <p className="text-white/80 text-sm/7">Email me directly and I'll do my best to help.</p>
          <a
            href="mailto:russ@tracksense.fm"
            className="inline-block mt-2 bg-white text-[#31326F] px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            russ@tracksense.fm
          </a>
          <p className="text-white/40 text-sm pt-2">– Russ</p>
        </div>
      </div>
    </>
  )
}

export default Support
