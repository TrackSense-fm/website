import { Link } from 'react-router-dom'
import { useInView } from '../../hooks/useInView'

const pillars = [
  {
    tag: "Player",
    heading: "Redesigned from scratch",
    description: "Dolby Atmos, lyrics, queue management, and artwork that fills the screen.",
  },
  {
    tag: "Stats",
    heading: "Your music, quantified",
    description: "Play counts, milestones, and history tracking for every song in your library.",
  },
  {
    tag: "Sharing",
    heading: "Better together",
    description: "Listen in sync, share what's playing, and see what your friends are into.",
    badge: "Coming soon",
  },
]

function Pillars() {
  const { ref, inView } = useInView()

  return (
    <div ref={ref} className="w-full">
      <div className="px-8 py-16 max-w-[920px] mx-auto flex flex-col gap-8">
      <h2 className={`text-2xl font-bold text-white tracking-tight transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>The ultimate Apple Music experience.</h2>
      <div className="flex flex-col md:flex-row rounded-2xl border border-white/10 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
        {pillars.map((p, i) => (
          <div
            key={p.tag}
            className={`flex flex-col gap-3 px-8 py-8 flex-1 bg-white/[0.02] transition-all duration-700 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: inView ? `${i * 100}ms` : '0ms' }}
          >
            <p className="text-white/40 text-xs uppercase tracking-widest font-bold">{p.tag}</p>
            <h3 className="text-lg font-bold text-white tracking-tight leading-snug">{p.heading}</h3>
            <p className="text-sm text-white/50 leading-6 tracking-tight">{p.description}</p>
            {p.badge
              ? <span className="text-xs font-bold text-white/30 mt-auto pt-2">{p.badge}</span>
              : <Link to="/features" className="text-xs font-bold text-white/40 hover:text-white/70 transition-colors mt-auto pt-2">Learn more →</Link>
            }
          </div>
        ))}
      </div>
      </div>
    </div>
  )
}

export default Pillars
