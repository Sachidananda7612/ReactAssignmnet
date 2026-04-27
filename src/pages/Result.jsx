import { useNavigate } from 'react-router-dom'
import { ArrowRight, RefreshCw, User, Image as ImageIcon } from 'lucide-react'

function Result() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Generated Face Sketch</h1>
        <p className="page-subtitle">
          AI-processed forensic sketch ready for analysis
        </p>
      </div>

      {/* Result Container */}
      <div className="result-container">
        {/* Sketch Display */}
        <div className="result-sketch">
          <div className="result-image face-canvas has-content">
            {/* CSS Generated Face - Same as SketchBuilder */}
            <div className="face-composite">
              <div className="face-base face-shape-round">
                {/* Ears */}
                <div className="face-ears">
                  <div className="face-ear left"></div>
                  <div className="face-ear right"></div>
                </div>

                {/* Hair */}
                <div className="face-hair short"></div>
                
                {/* Eyebrows */}
                <div className="face-eyebrows">
                  <div className="face-eyebrow"></div>
                  <div className="face-eyebrow"></div>
                </div>
                
                {/* Eyes */}
                <div className="face-eyes">
                  <div className="face-eye">
                    <div className="face-eye-highlight"></div>
                  </div>
                  <div className="face-eye">
                    <div className="face-eye-highlight"></div>
                  </div>
                </div>
                
                {/* Nose */}
                <div className="face-nose">
                  <div className="face-nostrils">
                    <div className="face-nostril"></div>
                    <div className="face-nostril"></div>
                  </div>
                </div>
                
                {/* Lips */}
                <div className="face-lips"></div>
              </div>
            </div>
          </div>

          {/* AI Confidence Badge */}
          <div className="confidence-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            AI Confidence: 92% Match Readiness
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button className="btn btn-primary btn-large" onClick={() => navigate('/matches')}>
            <User size={20} />
            Find Match
          </button>
          
          <button 
            className="btn btn-secondary btn-large" 
            onClick={() => alert('Converting sketch to photo-realistic image...')}
          >
            <ImageIcon size={20} />
            Convert to Photo
          </button>
          
          <button className="btn btn-outline btn-large" onClick={() => navigate('/sketch')}>
            <RefreshCw size={20} />
            Modify Sketch
          </button>
        </div>

        {/* Analysis Details */}
        <div className="card" style={{ marginTop: '2rem', textAlign: 'left' }}>
          <h3 style={{ 
            fontFamily: 'var(--font-display)', 
            color: 'var(--color-cyan)', 
            marginBottom: '1rem',
            fontSize: '1.1rem'
          }}>
            Sketch Analysis Report
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem'
          }}>
            <div style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid var(--color-border)'
            }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                Feature Detection
              </p>
              <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>5/5 Features Identified</p>
            </div>
            
            <div style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid var(--color-border)'
            }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                Image Quality
              </p>
              <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>High Definition</p>
            </div>
            
            <div style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid var(--color-border)'
            }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                Database Status
              </p>
              <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>Connected (15,420 Records)</p>
            </div>
            
            <div style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid var(--color-border)'
            }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                Processing Time
              </p>
              <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>1.2 seconds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Result
