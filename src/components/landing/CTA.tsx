import { useInView } from "../../hooks/useInView"
import AppStoreButton from "../AppStoreButton"

function CTA() {
  const { ref, inView } = useInView()

  return (
    <div className="px-8 py-16 flex flex-col items-center text-center">
      <div
        ref={ref}
        className={`flex flex-col items-center gap-6 transition-all duration-700 ease-out ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold text-white tracking-tight">Give it a try.</h2>
          <p className="text-white/50 text-base leading-6 tracking-tight max-w-sm">
            I think you'll like it.
          </p>
        </div>
        <AppStoreButton className="h-14" />
      </div>
    </div>
  )
}

export default CTA
