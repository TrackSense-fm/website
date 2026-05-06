import { useState } from "react"

function FAQItem({question, answer}: {question: String, answer: String}) {
  const [isExpanded, toggleIsExpanded] = useState(false)

  return (
    <div
      className="cursor-pointer border-b border-white/10 pt-3 pb-5 group"
      onClick={() => toggleIsExpanded(!isExpanded)}
    >
      <div className="flex items-center justify-between gap-6">
        <p className="text-white font-medium text-left text-base tracking-tight">{question}</p>
        <span className={`text-white/40 text-xl font-light flex-shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-45' : 'rotate-0'}`}>
          +
        </span>
      </div>
      <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="text-white/50 text-sm/7 text-left pt-3 tracking-tight">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export default FAQItem
