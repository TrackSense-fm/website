import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'
import ArchDivider from './ArchDivider'

function Footer() {
  return (
    <footer className='relative z-10 mt-[-60px]'>
      <ArchDivider />
      <div className='bg-white px-8 pt-14 pb-8'>
      <div className='safe-area mx-auto flex flex-col gap-12'>

        {/* Main row */}
        <div className='flex flex-col sm:flex-row justify-between gap-10'>

          {/* Left: brand */}
          <div className='flex flex-col gap-4 items-center sm:items-start'>
            <div className='flex items-center gap-2'>
              <img src={Logo} className='h-8 bg-white rounded-lg border' />
              <span className='text-lg text-[#31326F] font-bold tracking-tight'>TrackSense.fm</span>
            </div>
            <p className='text-[#31326F]/70 text-sm/6 tracking-tight text-center sm:text-left max-w-xs'>
              Your Apple Music stats, always on. See exactly how many times you've played that song.
            </p>
          </div>

          {/* Right: links */}
          <div className='flex gap-12 justify-center sm:justify-end'>
            <div className='flex flex-col gap-3'>
              <p className='text-[#31326F]/50 text-xs uppercase tracking-widest font-bold'>Links</p>
              <div className='flex flex-col gap-2'>
                <Link to='/support' className='text-[#31326F]/80 text-sm hover:text-[#31326F] transition-colors tracking-tight'>Support</Link>
                <Link to='/privacy' className='text-[#31326F]/80 text-sm hover:text-[#31326F] transition-colors tracking-tight'>Privacy Policy</Link>
                <Link to='/changelog' className='text-[#31326F]/80 text-sm hover:text-[#31326F] transition-colors tracking-tight'>Changelog</Link>
              </div>
            </div>
            <div className='flex flex-col gap-3'>
              <p className='text-[#31326F]/50 text-xs uppercase tracking-widest font-bold'>Follow</p>
              <div className='flex flex-col gap-2'>
                <a href='https://instagram.com/tracksense.fm' target='_blank' rel='noopener noreferrer'
                  className='flex items-center gap-2 text-[#31326F]/80 text-sm hover:text-[#31326F] transition-colors tracking-tight'>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
                <a href='https://github.com/TrackSense-fm' target='_blank' rel='noopener noreferrer'
                  className='flex items-center gap-2 text-[#31326F]/80 text-sm hover:text-[#31326F] transition-colors tracking-tight'>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-[#31326F]/10' />

        {/* Bottom bar */}
        <div className='flex flex-col md:flex-row justify-between gap-3'>
          <div className='flex flex-col gap-1 text-center md:text-left'>
            <p className='text-[#31326F]/50 text-sm tracking-tight'>© 2026 TrackSense.fm. All rights reserved.</p>
            <p className='text-[#31326F]/40 text-sm tracking-tight'>Built with ♥ by Russ</p>
          </div>
          <p className='text-[#31326F]/40 text-xs text-center md:text-right max-w-md tracking-tight leading-6'>
            TrackSense.fm is independent and not affiliated with Apple Inc. Apple Music, Apple, and the App Store are trademarks of Apple Inc.
          </p>
        </div>

      </div>
      <p className="text-[#31326F] text-5xl sm:text-6xl md:text-8xl font-black whitespace-nowrap select-none leading-none opacity-[0.04] overflow-hidden px-8 bg-white pt-8 pb-6"
        style={{ letterSpacing: '-4px' }}>
        TrackSense.fm
      </p>
      </div>
    </footer>
  )
}

export default Footer
