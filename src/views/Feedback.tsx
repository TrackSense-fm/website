import { useState } from 'react'
import SEO from '../components/SEO'
import { useInView } from '../hooks/useInView'

function Feedback() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const content = useInView()

  const inputClass = "w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/25 focus:bg-white/[0.07] transition-all"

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
          <p className="text-base font-normal text-white/50">Whether it's a bug, a feature request, or just a thought, it all helps.</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-16">
        <div
          ref={content.ref}
          className={`max-w-2xl mx-auto flex flex-col md:flex-row gap-12 transition-all duration-700 ease-out ${
            content.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >

          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Prefer email?</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">You can reach me directly at</p>
              <a href="mailto:russ@tracksense.fm" className="text-white text-sm font-semibold hover:text-white/70 transition-colors">
                russ@tracksense.fm
              </a>
            </div>
            <div className="border-t border-white/10 pt-5 flex flex-col gap-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Response time</p>
              <p className="text-white/50 text-sm leading-6 tracking-tight">I try to reply within a day or two. It's just me, so bear with me.</p>
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 bg-white/[0.04] border border-white/10 rounded-2xl px-6 py-7 flex flex-col gap-5 text-left">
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
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex mt-4">
              <button className="bg-white text-[#151420] font-bold text-sm px-6 py-3 rounded-full hover:bg-white/90 transition-colors cursor-pointer">
                Send feedback
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Feedback
