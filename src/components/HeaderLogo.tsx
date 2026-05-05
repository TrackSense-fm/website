import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'

function HeaderLogo() {
  return (
    <Link to='/'>
      <div className='flex items-center space-x-2'>
        <img src={Logo} className='h-8 bg-white rounded-lg'/>
        <span className='text-lg font-bold tracking-tight'>TrackSense.fm</span>
      </div>
    </Link>
  )
}

export default HeaderLogo