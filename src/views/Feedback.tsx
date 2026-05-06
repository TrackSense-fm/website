import { useState } from 'react'
import SEO from '../components/SEO'

function Feedback() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"

  return (
    <>
      <SEO
        title="Feedback – TrackSense"
        description="Share your thoughts on TrackSense. We'd love to hear from you."
        canonical="https://tracksense.fm/feedback"
      />

      {/* Hero */}
      <div className="ts-bg-purple px-8 pt-32 pb-16 flex flex-col items-center text-center">
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Feedback</p>
          <h1 className="text-4xl/12 tracking-tight font-bold text-white">I'd love to hear from you.</h1>
          <p className="text-base font-normal text-white/50">Whether it's a bug, a feature request, or just a thought — it all helps.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-16">
        <div className="max-w-[920px] mx-auto flex flex-col md:flex-row gap-12">

          {/* Form */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-white/40 text-xs uppercase tracking-widest font-bold">Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-white/40 text-xs uppercase tracking-widest font-bold">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-white/40 text-xs uppercase tracking-widest font-bold">Message</label>
              <textarea
                placeholder="What's on your mind?"
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={6}
                className={`${inputClass} resize-none`}
              />
            </div>
            <button className="bg-white text-[#151420] font-bold text-sm px-6 py-3 rounded-xl hover:bg-white/90 transition-colors cursor-pointer">
              Send feedback
            </button>
          </div>

          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0 flex flex-col gap-4 text-left">
            <div className="flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Prefer email?</p>
              <p className="text-white/60 text-sm leading-6 tracking-tight">You can reach me directly at</p>
              <a href="mailto:russ@tracksense.fm" className="text-white text-sm font-medium hover:text-white/70 transition-colors">
                russ@tracksense.fm
              </a>
            </div>
            <div className="border-t border-white/10 pt-4 flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Response time</p>
              <p className="text-white/60 text-sm leading-6 tracking-tight">I try to reply within a day or two. It's just me, so bear with me.</p>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Feedback
