import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'

function HeaderLogo() {
  return (
    <Link to='/'>
      <div className='flex items-center space-x-2'>
        <img src={Logo} className='h-8 rounded-lg'/>
        <span className='text-base font-medium tracking-tight text-white/70'>TrackSense.fm</span>
      </div>
    </Link>
  )
}

export default HeaderLogo