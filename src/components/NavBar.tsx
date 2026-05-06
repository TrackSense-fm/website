import { Link } from 'react-router-dom';
import HeaderLogo from './HeaderLogo';

function NavBar(
  {trigger} : {
    trigger: {
      ref: React.RefObject<HTMLDivElement | null>;
      inView: boolean;
    }
  }
) {
  return (
    <header className="flex fixed top-0 left-0 right-0 z-50 px-8 py-4 items-center bg-[#151420]/90 backdrop-blur-md border-b border-white/10">
      <div className="safe-area mx-auto flex items-center justify-between">
        <div className="flex gap-2.5 items-center text-white">
          <HeaderLogo />
        </div>
        <div className="flex gap-6 items-center text-sm font-medium tracking-tight">
          <Link to='/features' className='hidden md:block text-white/60 hover:text-white transition-colors'>Features</Link>
          <Link to='/support' className='hidden md:block text-white/60 hover:text-white transition-colors'>Support</Link>
          <a href='https://apps.apple.com/us/app/tracksense-fm/id6761087583' target='_blank'>
            <button className='bg-white text-[#151420] px-6 py-2 rounded-lg font-bold cursor-pointer'>Download</button>
          </a>
        </div>
      </div>
    </header>
  )
}

export default NavBar