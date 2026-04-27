import { Cpu, Shield, Fingerprint, FileText, Target, Database, Brain, Lock, Layers, MessageSquare, Wand2, Search, CheckCircle2, Code, Github, Mail } from 'lucide-react'

function About() {
  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">About Our Project</h1>
        <p className="page-subtitle">
          Comprehensive information about the Forensic Face Sketch System
        </p>
      </div>

      {/* Main About Section */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header" style={{ justifyContent: 'center' }}>
          <div className="card-icon">
            <FileText size={24} />
          </div>
          <h2 className="card-title">Project Overview</h2>
        </div>
        <p style={{ 
          color: 'var(--color-text-secondary)', 
          lineHeight: '1.8',
          fontSize: '1rem',
          textAlign: 'center',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          Our Forensic Face Sketch System helps police create suspect sketches from witness 
          descriptions. Witnesses type what they remember about a person's face, and our 
          system turns those words into a clear picture. The system then searches through 
          criminal databases to find people who look similar to the sketch. This helps police 
          find suspects quickly and solve cases faster.
        </p>
      </div>

      {/* Feature Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="card">
          <div className="card-header">
            <div className="card-icon">
              <Cpu size={24} />
            </div>
            <h3 className="card-title">AI-Powered</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            Neural network-based facial feature recognition and matching. Our system 
            utilizes deep learning algorithms trained on thousands of facial profiles 
            to ensure accurate identification and matching capabilities.
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-icon">
              <Shield size={24} />
            </div>
            <h3 className="card-title">Secure Database</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            Access to comprehensive criminal records with encrypted storage. All data 
            is protected using military-grade encryption protocols to ensure sensitive 
            information remains confidential and secure.
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-icon">
              <Fingerprint size={24} />
            </div>
            <h3 className="card-title">High Accuracy</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            92%+ confidence matching using advanced biometric algorithms. The system 
            continuously learns and improves its recognition capabilities through 
            machine learning feedback loops.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div className="card-icon">
            <Layers size={24} />
          </div>
          <h2 className="card-title">How It Works</h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.5rem'
        }}>
          {[
            { icon: MessageSquare, step: '1', title: 'Description', desc: 'Witness describes suspect appearance in natural language' },
            { icon: Wand2, step: '2', title: 'AI Generation', desc: 'System generates initial sketch using AI algorithms' },
            { icon: CheckCircle2, step: '3', title: 'Refinement', desc: 'Witness refines features to match their memory' },
            { icon: Search, step: '4', title: 'Database Match', desc: 'System searches criminal database for matches' }
          ].map((item, index) => (
            <div key={index} style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1.5rem', 
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                background: 'var(--gradient-cyan)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white'
              }}>
                <item.icon size={20} />
              </div>
              <span style={{ 
                position: 'absolute', 
                top: '1rem', 
                left: '1rem',
                width: '24px',
                height: '24px',
                background: 'var(--color-bg-tertiary)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--color-cyan)'
              }}>{item.step}</span>
              <h4 style={{ color: 'var(--color-text-primary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                {item.title}
              </h4>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div className="card-icon">
            <Code size={24} />
          </div>
          <h2 className="card-title">Technology Stack</h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '1rem'
        }}>
          {[
            { label: 'Frontend', value: 'React 18 + Vite' },
            { label: 'Routing', value: 'React Router v6' },
            { label: 'Styling', value: 'Plain CSS' },
            { label: 'Icons', value: 'Lucide React' },
            { label: 'State', value: 'React useState' },
            { label: 'Build Tool', value: 'Vite 5.x' }
          ].map((tech, index) => (
            <div key={index} style={{ 
              background: 'var(--color-bg-secondary)', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid var(--color-border)',
              textAlign: 'center'
            }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                {tech.label}
              </p>
              <p style={{ color: 'var(--color-cyan)', fontWeight: 600, fontSize: '0.9rem' }}>
                {tech.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div className="card-icon">
            <Target size={24} />
          </div>
          <h2 className="card-title">Technical Specifications</h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem'
        }}>
          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              marginBottom: '1rem',
              color: 'var(--color-cyan)'
            }}>
              <Brain size={20} />
              <span style={{ fontWeight: 600 }}>AI Engine</span>
            </div>
            <ul style={{ 
              color: 'var(--color-text-secondary)', 
              fontSize: '0.9rem',
              lineHeight: '1.8',
              paddingLeft: '1.2rem'
            }}>
              <li>Convolutional Neural Networks (CNN)</li>
              <li>Facial Landmark Detection</li>
              <li>Real-time Feature Extraction</li>
              <li>Similarity Scoring Algorithm</li>
            </ul>
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              marginBottom: '1rem',
              color: 'var(--color-cyan)'
            }}>
              <Database size={20} />
              <span style={{ fontWeight: 600 }}>Database</span>
            </div>
            <ul style={{ 
              color: 'var(--color-text-secondary)', 
              fontSize: '0.9rem',
              lineHeight: '1.8',
              paddingLeft: '1.2rem'
            }}>
              <li>15,000+ Criminal Records</li>
              <li>Indexed Facial Profiles</li>
              <li>Sub-second Query Response</li>
              <li>Regular Data Updates</li>
            </ul>
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              marginBottom: '1rem',
              color: 'var(--color-cyan)'
            }}>
              <Lock size={20} />
              <span style={{ fontWeight: 600 }}>Security</span>
            </div>
            <ul style={{ 
              color: 'var(--color-text-secondary)', 
              fontSize: '0.9rem',
              lineHeight: '1.8',
              paddingLeft: '1.2rem'
            }}>
              <li>AES-256 Encryption</li>
              <li>Role-based Access Control</li>
              <li>Audit Logging</li>
              <li>GDPR Compliant</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Project Objectives */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div className="card-icon">
            <Target size={24} />
          </div>
          <h2 className="card-title">Project Objectives</h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem'
        }}>
          {[
            'Assist law enforcement in suspect identification',
            'Reduce investigation time through AI automation',
            'Provide accurate facial matching capabilities',
            'Maintain secure handling of sensitive data',
            'Create an intuitive interface for witnesses',
            'Enable rapid database searches'
          ].map((objective, index) => (
            <div 
              key={index}
              style={{ 
                background: 'var(--color-bg-secondary)', 
                padding: '1rem 1.25rem', 
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <span style={{ 
                width: '24px', 
                height: '24px', 
                background: 'var(--gradient-cyan)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'white',
                flexShrink: 0
              }}>
                {index + 1}
              </span>
              {objective}
            </div>
          ))}
        </div>
      </div>

      {/* Contact / Support */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon">
            <Mail size={24} />
          </div>
          <h2 className="card-title">Contact & Support</h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem'
        }}>
          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            textAlign: 'center'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '0.5rem', 
              marginBottom: '0.5rem',
              color: 'var(--color-cyan)'
            }}>
              <Github size={20} />
              <span style={{ fontWeight: 600 }}>Project Repository</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              View source code and documentation
            </p>
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            textAlign: 'center'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '0.5rem', 
              marginBottom: '0.5rem',
              color: 'var(--color-cyan)'
            }}>
              <Mail size={20} />
              <span style={{ fontWeight: 600 }}>Support Email</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Contact our support team for assistance
            </p>
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            textAlign: 'center'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '0.5rem', 
              marginBottom: '0.5rem',
              color: 'var(--color-cyan)'
            }}>
              <Shield size={20} />
              <span style={{ fontWeight: 600 }}>Security Reports</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              Report security vulnerabilities
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
