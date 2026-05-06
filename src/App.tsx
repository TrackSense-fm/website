import './App.css'
import { Routes, Route, useLocation} from 'react-router-dom'

// Views
import Home from './views/Home'
import Stats from './views/Stats'
import Features from './views/Features'
import Feedback from './views/Feedback'
import Privacy from './views/Privacy'
import Support from './views/Support'
import Changelog from './views/Changelog'

// Components
import Footer from './components/Footer'
import NavBar from './components/NavBar'
import { useInViewContinuous } from './hooks/useInViewContinuous'

function App() {
  const location = useLocation()
  // Triggers a change in color of nav bar
  const navBarToggleTrigger = useInViewContinuous()
  
  return (
    <>
      <NavBar trigger={navBarToggleTrigger} />
      <Routes>
        <Route path="/" element={<Home key={location.key} navBarTrigger={navBarToggleTrigger} />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/features" element={<Features />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/support" element={<Support />} />
        <Route path="/changelog" element={<Changelog />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
