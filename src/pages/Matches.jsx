import { useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertTriangle, User } from 'lucide-react'

const DUMMY_MATCHES = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    crimeType: 'Theft',
    similarity: 92,
    image: 'https://via.placeholder.com/300x300/1a2029/00d4ff?text=RK'
  },
  {
    id: 2,
    name: 'Akash Patel',
    crimeType: 'Fraud',
    similarity: 88,
    image: 'https://via.placeholder.com/300x300/1a2029/00d4ff?text=AP'
  },
  {
    id: 3,
    name: 'John Williams',
    crimeType: 'Robbery',
    similarity: 85,
    image: 'https://via.placeholder.com/300x300/1a2029/00d4ff?text=JW'
  },
  {
    id: 4,
    name: 'Suresh Reddy',
    crimeType: 'Assault',
    similarity: 81,
    image: 'https://via.placeholder.com/300x300/1a2029/00d4ff?text=SR'
  },
  {
    id: 5,
    name: 'Mohammed Ali',
    crimeType: 'Burglary',
    similarity: 76,
    image: 'https://via.placeholder.com/300x300/1a2029/00d4ff?text=MA'
  }
]

function Matches() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Top Criminal Matches</h1>
        <p className="page-subtitle">
          Potential suspects ranked by facial similarity
        </p>
      </div>

      {/* Warning Banner */}
      <div style={{ 
        background: 'rgba(245, 158, 11, 0.1)', 
        border: '1px solid var(--color-warning)',
        borderRadius: '12px',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '2rem'
      }}>
        <AlertTriangle size={20} style={{ color: 'var(--color-warning)' }} />
        <span style={{ color: 'var(--color-warning)', fontSize: '0.9rem' }}>
          These results are AI-generated matches. Human verification is required before taking any action.
        </span>
      </div>

      {/* Matches Grid */}
      <div className="matches-grid">
        {DUMMY_MATCHES.map((match, index) => (
          <div key={match.id} className="match-card">
            {/* Rank Badge */}
            <div style={{ 
              position: 'absolute', 
              top: '1rem', 
              left: '1rem',
              width: '32px',
              height: '32px',
              background: index === 0 ? 'var(--gradient-cyan)' : 'var(--color-bg-secondary)',
              border: `1px solid ${index === 0 ? 'var(--color-cyan)' : 'var(--color-border)'}`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '0.9rem',
              color: index === 0 ? 'white' : 'var(--color-text-secondary)',
              zIndex: 10
            }}>
              #{index + 1}
            </div>

            {/* Match Image */}
            <div className="match-image">
              <div style={{ 
                width: '100%', 
                height: '100%', 
                background: 'var(--color-bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-cyan)',
                fontSize: '3rem',
                fontFamily: 'var(--font-display)',
                fontWeight: '700'
              }}>
                {match.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>

            {/* Match Content */}
            <div className="match-content">
              <div className="match-header">
                <h3 className="match-name">{match.name}</h3>
                <span className="match-similarity">{match.similarity}%</span>
              </div>
              
              <p className="match-crime">
                <AlertTriangle size={14} />
                {match.crimeType}
              </p>

              {/* Match Bar */}
              <div style={{ marginTop: '1rem' }}>
                <div style={{ 
                  height: '4px', 
                  background: 'var(--color-bg-secondary)',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    width: `${match.similarity}%`, 
                    height: '100%',
                    background: match.similarity > 85 
                      ? 'var(--gradient-cyan)' 
                      : match.similarity > 70 
                        ? 'var(--color-warning)' 
                        : 'var(--color-danger)',
                    borderRadius: '2px'
                  }} />
                </div>
                <p style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--color-text-muted)', 
                  marginTop: '0.5rem',
                  textAlign: 'right'
                }}>
                  Match Confidence
                </p>
              </div>

              {/* View Details Button */}
              <button 
                className="btn btn-outline"
                style={{ width: '100%', marginTop: '1rem', padding: '0.5rem' }}
                onClick={() => alert(`Viewing details for ${match.name}`)}
              >
                <User size={16} />
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="matches-actions">
        <button className="btn btn-primary btn-large" onClick={() => navigate('/sketch')}>
          <ArrowLeft size={20} />
          New Search
        </button>
      </div>

      {/* Summary Stats */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '1.5rem',
          textAlign: 'center'
        }}>
          <div>
            <p style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '1.5rem', 
              color: 'var(--color-cyan)',
              fontWeight: '700'
            }}>
              5
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Matches Found
            </p>
          </div>
          <div>
            <p style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '1.5rem', 
              color: 'var(--color-success)',
              fontWeight: '700'
            }}>
              84.4%
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Avg. Similarity
            </p>
          </div>
          <div>
            <p style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '1.5rem', 
              color: 'var(--color-warning)',
              fontWeight: '700'
            }}>
              0.8s
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Search Time
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Matches
