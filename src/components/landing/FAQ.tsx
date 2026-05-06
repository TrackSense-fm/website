import { useInView } from "../../hooks/useInView"
import FAQItem from "../FAQItem"

const faqs = [
  {
    question: "Do I need an Apple Music subscription to use TrackSense?",
    answer: "Not necessarily. You can access the app without an active Apple Music subscription. Although, you can only update stats and access playback features on devices with an active Apple Music subscription."
  },
  {
    question: "Is TrackSense free to use?",
    answer: "Yes! TrackSense is completely free to use."
  },
  {
    question: "How does sync work?",
    answer: "When you press Sync, your music data is uploaded to the cloud, which is then used to generate your insights across the app."
  },
  {
    question: "Is my data secure?",
    answer: "Of course! Your data is stored in a private database, completely anonymised. No personal data is collected by TrackSense."
  }
]

function FAQ() {
  const { ref, inView } = useInView()

  return (
    <div className="px-8 py-16">
      <div ref={ref} className="max-w-[920px] mx-auto rounded-2xl border border-white/10 bg-white/[0.02] px-8 md:px-12 py-10 flex flex-col md:flex-row gap-12">
        <div className={`flex flex-col gap-2 md:w-64 flex-shrink-0 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold text-left">FAQ</p>
          <h2 className="text-2xl font-bold text-white tracking-tight text-left">Common questions</h2>
          <p className="text-white/40 text-sm leading-6 tracking-tight mt-1 text-left">Answered by me</p>
        </div>
        <div className="flex-1">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ease-out ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: inView ? `${i * 80}ms` : '0ms' }}
            >
              <FAQItem question={faq.question} answer={faq.answer} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ
