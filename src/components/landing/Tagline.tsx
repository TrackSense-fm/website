import { useInView } from '../../hooks/useInView'

function Tagline() {
  const { ref, inView } = useInView()

  return (
    <div className="px-8 py-16 max-w-[920px] mx-auto">
      <p
        ref={ref}
        className={`text-3xl md:text-4xl font-bold text-white tracking-tight transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        Apple Music is great.{' '}
        <span className="text-white/30">Its app, less so.</span>
      </p>
    </div>
  )
}

export default Tagline
