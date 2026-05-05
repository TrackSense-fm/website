import Carousel from '../components/landing/Carousel'
import CTA from '../components/landing/CTA'
import FAQ from '../components/landing/FAQ'
import Features from '../components/landing/Features'
import Hero from '../components/landing/Hero'
import SEO from '../components/SEO'

function Home(
  {navBarTrigger} : {
    navBarTrigger: {
      ref: React.RefObject<HTMLDivElement | null>;
      inView: boolean;
    }
  }
) {
  // let color = "#31326F"

  return (
    <>
      <SEO
        title="TrackSense – Your Apple Music, quantified"
        description="TrackSense.fm shows you exactly how many times you've played your Apple Music songs. Play counts, top tracks, listening history, milestones, and more — free on iPhone."
        canonical="https://tracksense.fm/"
      />
      <Hero navBarTrigger={navBarTrigger} />
      <Carousel />
      <Features />
      <FAQ />
      <CTA />
    </>
  )
}

export default Home
