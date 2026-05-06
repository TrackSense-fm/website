import CTA from '../components/landing/CTA'
import FAQ from '../components/landing/FAQ'
import Hero from '../components/landing/Hero'
import Pillars from '../components/landing/Pillars'
import SEO from '../components/SEO'

function Home(
  {navBarTrigger} : {
    navBarTrigger: {
      ref: React.RefObject<HTMLDivElement | null>;
      inView: boolean;
    }
  }
) {
  return (
    <>
      <SEO
        title="TrackSense – Apple Music, reimagined"
        description="TrackSense is a full Apple Music experience — redesigned player, real listening stats, and a library browser that finally makes sense. Free on iPhone."
        canonical="https://tracksense.fm/"
      />
      <Hero navBarTrigger={navBarTrigger} />
      <Pillars />
      <FAQ />
      <CTA />
    </>
  )
}

export default Home
