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
    <header className={`flex fixed top-0 left-0 right-0 z-50 px-8 transition-all duration-300 items-center ${
        trigger.inView
          ? 'py-12 bg-transparent'
          : 'py-4 bg-white border-y border-[#31326F]/10'
      }`}>
      <div className={`safe-area mx-auto flex items-center ${
        trigger.inView ? '' : 'justify-between'
      }`}>
        <div className={`flex gap-2.5 items-center ${trigger.inView ? 'mx-auto md:mx-0 text-white' : 'ts-purple'}`}>
          <HeaderLogo />
        </div>
        <div className={`flex gap-8 items-center text-sm ${trigger.inView ? 'hidden' : 'visible'} font-medium tracking-tight`}>
          <div className={`hidden gap-8`}>
            <p>Features</p>
            <p>About</p>
          </div>
          <a href='https://apps.apple.com/us/app/tracksense-fm/id6761087583' target='_blank'>
            <button className='ts-bg-purple text-white px-6 py-2 rounded-lg font-bold cursor-pointer'>Get the app</button>
          </a>
        </div>
      </div>
    </header>
  )
}

export default NavBar