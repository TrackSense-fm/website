import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'

function Footer() {
  return (
    <footer>
      <div className='bg-[#151420] px-8 pt-14 pb-8'>
      <div className='safe-area mx-auto flex flex-col gap-12'>

        {/* Main row */}
        <div className='flex flex-col sm:flex-row justify-between gap-10'>

          {/* Left: brand */}
          <div className='flex flex-col gap-4 items-center sm:items-start'>
            <div className='flex items-center gap-2'>
              <img src={Logo} className='h-8 rounded-lg' />
              <span className='text-base text-white font-medium tracking-tight text-white/70'>TrackSense.fm</span>
            </div>
            <p className='text-white/50 text-sm/6 tracking-tight text-center sm:text-left max-w-xs'>
              The ultimate Apple Music experience. Player, stats, and sharing in one app.
            </p>
          </div>

          {/* Right: links */}
          <div className='flex gap-12 justify-center sm:justify-end'>
            <div className='flex flex-col gap-3'>
              <p className='text-white/40 text-xs uppercase tracking-widest font-bold'>Links</p>
              <div className='flex flex-col gap-2'>
                <Link to='/feedback' className='text-white/60 text-sm hover:text-white transition-colors tracking-tight'>Feedback</Link>
                <Link to='/privacy' className='text-white/60 text-sm hover:text-white transition-colors tracking-tight'>Privacy Policy</Link>
                <Link to='/changelog' className='text-white/60 text-sm hover:text-white transition-colors tracking-tight'>Changelog</Link>
              </div>
            </div>
            <div className='flex flex-col gap-3'>
              <p className='text-white/40 text-xs uppercase tracking-widest font-bold'>Follow</p>
              <div className='flex flex-col gap-2'>
                <a href='https://instagram.com/tracksensefm' target='_blank' rel='noopener noreferrer'
                  className='flex items-center gap-2 text-white/60 text-sm hover:text-white transition-colors tracking-tight'>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-white/10' />

        {/* Bottom bar */}
        <div className='flex flex-col md:flex-row justify-between gap-3'>
          <div className='flex flex-col gap-1 text-center md:text-left'>
            <p className='text-white/40 text-sm tracking-tight'>© 2026 TrackSense.fm. All rights reserved.</p>
            <p className='text-white/30 text-sm tracking-tight'>Built with ♥ by Russ</p>
          </div>
          <p className='text-white/30 text-xs text-center md:text-right max-w-md tracking-tight leading-6'>
            TrackSense.fm is independent and not affiliated with Apple Inc. Apple Music, Apple, and the App Store are trademarks of Apple Inc.
          </p>
        </div>

      </div>
      <p className="text-white text-5xl sm:text-6xl md:text-8xl font-black whitespace-nowrap select-none leading-none opacity-[0.06] overflow-hidden px-8 bg-[#151420] pt-8 pb-6"
        style={{ letterSpacing: '-4px' }}>
        TrackSense.fm
      </p>
      </div>
    </footer>
  )
}

export default Footer
