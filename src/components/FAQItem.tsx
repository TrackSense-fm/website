import { useState } from "react"

function FAQItem({question, answer}: {question: String, answer: String}) {
  const [isExpanded, toggleIsExpanded] = useState(false)

  return (
    <div className="bg-[#31326F]/8 cursor-pointer rounded-2xl p-1.5 w-full"
      onClick={() => toggleIsExpanded(!isExpanded)}>
      <div className="flex px-6 items-center justify-between">
        <p className="ts-purple font-bold text-left py-1.5 text-base/7 mr-6 tracking-tight">{question}</p>
        <span 
          className="ts-purple text-2xl font-semibold">
            {isExpanded ? "–" : "+"}
        </span>
      </div>
      <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden pt-2">
          <div className="bg-white rounded-xl px-6 py-4">
            <p className="text-black text-base/7 text-left">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQItem