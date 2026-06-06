import AppStoreButtonImg from '../assets/AppStoreButton.svg'

function AppStoreButton(
  {className} : {
    className: string
  }
) {
  return(
    <a className='cursor-pointer' href='https://apps.apple.com/us/app/tracksense-fm/id6761087583' target='_blank'>
      <img className={className} src={AppStoreButtonImg.src} alt="Download on the App Store" />
    </a>
  )
}

export default AppStoreButton