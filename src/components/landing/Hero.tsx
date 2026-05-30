import { useInView } from "../../hooks/useInView"
import AppStoreButton from '../AppStoreButton';
import LibraryView from '../../assets/screenshots/LibraryView.png';
import NowPlaying from '../../assets/screenshots/NowPlaying.png';
import StatsView from '../../assets/screenshots/StatsView.png';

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
    <div className='flex flex-col ts-bg-purple px-8 pt-32 pb-24 items-center text-center'>
      <div ref={navBarTrigger.ref} className='h-0 w-0'></div>
      <div ref={hero.ref} className={`flex flex-col items-center gap-10 max-w-2xl mx-auto transition-all duration-700 ease-out delay-100 ${hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className='flex flex-col gap-4'>
          <h1 className='text-4xl/12 tracking-tight text-white font-bold'>Apple Music is great.<br /><span className='text-white/30'>Its app, less so.</span></h1>
          <h2 className='text-base md:text-lg font-normal text-white/50'>So, here's a better one.</h2>
        </div>
        <div className={`transition-all duration-700 ease-out delay-300 ${hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <AppStoreButton className='h-14' />
        </div>
        <div className={`relative flex items-center justify-center transition-all duration-700 ease-out delay-500 ${hero.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <img
            src={StatsView}
            alt="TrackSense stats view"
            className="w-44 md:w-56 rounded-3xl shadow-2xl absolute -left-28 md:-left-36 -rotate-6"
          />
          <img
            src={LibraryView}
            alt="TrackSense library view"
            className="w-48 md:w-64 rounded-3xl shadow-2xl relative z-10"
          />
          <img
            src={NowPlaying}
            alt="TrackSense now playing"
            className="w-44 md:w-56 rounded-3xl shadow-2xl absolute -right-28 md:-right-36 rotate-6"
          />
        </div>
      </div>
    </div>
  )
}

export default Hero