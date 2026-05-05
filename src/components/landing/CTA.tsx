import { useInView } from "../../hooks/useInView"
import AppStoreButton from "../AppStoreButton"

function CTA() {
  const { ref, inView } = useInView()

  return (
    <div className="ts-bg-purple px-8 pt-16 pb-24 flex flex-col items-center text-center">
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className={`flex flex-col gap-4 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <h1 className="text-4xl/11 tracking-tight font-bold text-white">Ready to Explore?</h1>
          <p className="text-white/70 text-lg tracking-tight max-w-md">
            Download TrackSense and start uncovering the music stats you never knew you were missing.
          </p>
        </div>
        <div className={`flex flex-col items-center gap-2 transition-all duration-700 ease-out delay-200 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <AppStoreButton className="h-14" />
          <p className="text-white/50 text-sm tracking-tight">Requires Apple Music • iPhone only • Free</p>
        </div>
      </div>
    </div>
  )
}

export default CTA
