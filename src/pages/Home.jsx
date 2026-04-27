import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="hero">
      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          AI-powered criminal identification system
        </div>

        {/* Main Title */}
        <h1 className="hero-title">
          Forensic Face
          <br />
          <span className="hero-title-accent">Sketch Construction</span>
          <br />
          and Recognition
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          Advanced AI-based forensic tool for creating accurate suspect sketches 
          and matching them against criminal databases with high precision
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta">
          <button className="btn btn-primary btn-large" onClick={() => navigate('/sketch')}>
            Start Investigation
            <ArrowRight size={20} />
          </button>
          <button className="btn btn-secondary btn-large" onClick={() => navigate('/about')}>
            About Project
          </button>
          <button className="btn btn-outline btn-large" onClick={() => navigate('/team')}>
            Meet the Team
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
