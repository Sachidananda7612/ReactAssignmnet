import { Routes, Route, NavLink } from 'react-router-dom'
import { Shield, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import SketchBuilder from './pages/SketchBuilder.jsx'
import Result from './pages/Result.jsx'
import Matches from './pages/Matches.jsx'
import Team from './pages/Team.jsx'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-content">
          <NavLink to="/" className="nav-logo">
            <div className="nav-logo-icon">
              <Shield size={24} />
            </div>
            <span className="nav-logo-text">Forensic Sketch</span>
          </NavLink>
          
          <ul className="nav-links" style={{ display: mobileMenuOpen ? 'flex' : undefined }}>
            <li>
              <NavLink to="/" className="nav-link" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link">About Project</NavLink>
            </li>
            <li>
              <NavLink to="/sketch" className="nav-link">Sketch Builder</NavLink>
            </li>
            <li>
              <NavLink to="/team" className="nav-link">Team</NavLink>
            </li>
          </ul>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sketch" element={<SketchBuilder />} />
          <Route path="/result" element={<Result />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-text">
          © 2024 Forensic Face Sketch System. AI-powered criminal identification platform.
        </p>
      </footer>
    </div>
  )
}

export default App
