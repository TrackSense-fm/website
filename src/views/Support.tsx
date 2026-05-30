import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import FAQItem from '../components/FAQItem'
import SEO from '../components/SEO'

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
    answer: "Try force-quitting and reopening the app. If the issue persists, reach out via the feedback page and I'll look into it."
  }
]

function Support() {
  const content = useInView()

  return (
    <>
      <SEO
        title="Support – TrackSense"
        description="Need help with TrackSense? Find answers to common questions about play counts, syncing, Apple Music, and data privacy."
        canonical="https://tracksense.fm/support"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Support</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">Having trouble?</h1>
          <p className="text-base font-normal text-white/50">Check the common questions below. If you're still stuck, I'm happy to help.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-16">
        <div
          ref={content.ref}
          className={`max-w-[920px] mx-auto flex flex-col md:flex-row gap-12 transition-all duration-700 ease-out ${
            content.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Common questions</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">The most frequent issues, answered.</p>
            </div>
            <div className="border-t border-white/10 pt-5 flex flex-col gap-3">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Still stuck?</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">Send me a message and I'll get back to you as soon as I can.</p>
              <Link
                to="/feedback"
                className="inline-block bg-white text-[#151420] px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-white/90 transition-colors text-center"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Questions */}
          <div className="flex-1">
            {topics.map((topic, i) => (
              <FAQItem key={i} question={topic.question} answer={topic.answer} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Support
