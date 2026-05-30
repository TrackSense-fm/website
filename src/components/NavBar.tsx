import { useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderLogo from './HeaderLogo';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#151420]/90 backdrop-blur-md border-b border-white/10">
        <div className="safe-area mx-auto flex items-center justify-between px-8 py-4">
          <div className="flex gap-3 items-center text-white">
            <button
              className='md:hidden flex flex-col gap-1 p-1 cursor-pointer'
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`block w-4 h-0.5 bg-white transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </button>
            <HeaderLogo />
          </div>

          <div className="flex gap-6 items-center text-sm font-medium tracking-tight">
            <Link to='/features' className='hidden md:block text-white/60 hover:text-white transition-colors'>Features</Link>
            <Link to='/support' className='hidden md:block text-white/60 hover:text-white transition-colors'>Support</Link>
            <a href='https://apps.apple.com/us/app/tracksense-fm/id6761087583' target='_blank' className={`transition-opacity duration-300 ${menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              <button className='bg-white text-[#151420] px-6 py-2 rounded-full font-bold cursor-pointer'>Download</button>
            </a>
          </div>
        </div>
      </header>

      <div className={`md:hidden fixed inset-0 z-40 bg-[#151420] flex flex-col px-8 pt-24 pb-12 transition-all duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <nav className="flex flex-col gap-8 flex-1">
          <Link to='/features' className={`text-3xl font-bold text-white/80 hover:text-white transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} onClick={() => setMenuOpen(false)}>Features</Link>
          <Link to='/support' className={`text-3xl font-bold text-white/80 hover:text-white transition-all duration-300 delay-75 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} onClick={() => setMenuOpen(false)}>Support</Link>
        </nav>
        <a href='https://apps.apple.com/us/app/tracksense-fm/id6761087583' target='_blank' onClick={() => setMenuOpen(false)}>
          <button className='w-full bg-white text-[#151420] py-4 rounded-2xl text-lg font-bold cursor-pointer'>Download on the App Store</button>
        </a>
      </div>
    </>
  )
}

export default NavBar