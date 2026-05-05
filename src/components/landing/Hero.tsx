import StatsAsset from '../../assets/StatsAsset.png'
import { useInView } from "../../hooks/useInView"
import AppStoreButton from '../AppStoreButton';

function Hero(
  {navBarTrigger} : {
    navBarTrigger: {
      ref: React.RefObject<HTMLDivElement | null>;
      inView: boolean;
    }
  }
) {
  const hero = useInView()

  return (
    <div className={'flex flex-col ts-bg-purple px-8 pt-14 md:pt-8 pb-0'}>
      <div ref={navBarTrigger.ref} className='h-12 md:h-0 w-0'></div>
      <div className='flex flex-col md:flex-row items-center max-w-[920px] mx-auto gap-8 md:gap-0'>
        <div className='flex space-y-10 md:space-y-16 flex-col my-auto md:mr-8 md:pt-36 md:pb-24'>
          <div ref={hero.ref} className={`flex flex-col space-y-4 items-center md:items-start transition-all duration-700 ease-out delay-100 ${hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h1 className='text-4xl/12 tracking-tight md:text-left text-white font-bold'>You've played that song way more times than you'd like to admit.</h1>
            <h2 className='text-lg md:text-xl md:text-left font-medium text-white'>TrackSense.fm tells you exactly how many.</h2>
          </div>
          <div className={`flex flex-col items-center md:items-start transition-all duration-700 ease-out delay-300 ${hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className='flex'>
              <AppStoreButton className='h-14' />
              {/* <a href="https://testflight.apple.com/join/p1rEdfdy">
                <button className='bg-white flex items-center py-3 px-8 rounded-xl gap-2 ts-purple font-semibold cursor-pointer'>
                  Get the beta
                </button>
              </a> */}
            </div>
            <div className="flex items-center gap-2 mt-4">
              <p className="text-white/50 text-sm mt-1">Requires Apple Music • iPhone only • Free</p>
            </div>
          </div>
        </div>
        <img src={StatsAsset} className='w-80 md:self-end' alt="TrackSense app showing your Apple Music stats" />
      </div>
    </div>
  )
}

export default Hero