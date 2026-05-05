import { useInView } from "../../hooks/useInView"
import FAQItem from "../FAQItem"
import SectionHeader from "./SectionHeader"

const faqs = [
  {
    question: "Do I need an Apple Music subscription to use TrackSense?",
    answer: "Unfortunately, yes. TrackSense works alongside Apple Music to show you your music insights. You will need an active Apple Music subscription to use TrackSense."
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
    <div className="bg-gray-100 px-8 py-16 flex">
      <div ref={ref} className="flex flex-col md:flex-row safe-area mx-auto gap-6 md:gap-12">
        <div className={`flex flex-col gap-2 min-w-4xs max-w-4xs transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <SectionHeader
            subheading={undefined}
            heading="Most common questions"
            description={undefined}
            className="md:text-left"
          />
          <p className="ts-purple md:text-left">Answered by me</p>
        </div>
        <div className="space-y-4 w-full">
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
