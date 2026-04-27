import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Palette, 
  Eye, 
  CircleDot, 
  Smile, 
  Square, 
  RefreshCw,
  ArrowRight,
  Check,
  MessageSquare,
  SlidersHorizontal,
  Sparkles,
  AlertCircle
} from 'lucide-react'

const FEATURES = {
  hair: ['Short', 'Curly', 'Bald', 'Long', 'Side Cut'],
  eyes: ['Small', 'Sharp', 'Round', 'Narrow'],
  nose: ['Broad', 'Pointed', 'Flat', 'Long'],
  lips: ['Thin', 'Medium', 'Thick'],
  faceShape: ['Round', 'Oval', 'Square', 'Long']
}

function SketchBuilder() {
  const navigate = useNavigate()
  const [step, setStep] = useState('description') // 'description' | 'refinement' | 'generated'
  const [description, setDescription] = useState('')
  const [selections, setSelections] = useState({
    hair: '',
    eyes: '',
    nose: '',
    lips: '',
    faceShape: ''
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState(null)

  const selectFeature = (category, value) => {
    setSelections(prev => ({ ...prev, [category]: value }))
  }

  const parseDescription = (desc) => {
    const lowerDesc = desc.toLowerCase()
    const newSelections = { hair: '', eyes: '', nose: '', lips: '', faceShape: '' }
    
    // Parse hair
    if (lowerDesc.includes('bald')) newSelections.hair = 'Bald'
    else if (lowerDesc.includes('curly')) newSelections.hair = 'Curly'
    else if (lowerDesc.includes('long')) newSelections.hair = 'Long'
    else if (lowerDesc.includes('side cut') || lowerDesc.includes('sidecut')) newSelections.hair = 'Side Cut'
    else if (lowerDesc.includes('short') || lowerDesc.includes('hair')) newSelections.hair = 'Short'
    
    // Parse eyes
    if (lowerDesc.includes('small')) newSelections.eyes = 'Small'
    else if (lowerDesc.includes('sharp')) newSelections.eyes = 'Sharp'
    else if (lowerDesc.includes('round')) newSelections.eyes = 'Round'
    else if (lowerDesc.includes('narrow')) newSelections.eyes = 'Narrow'
    
    // Parse nose
    if (lowerDesc.includes('broad')) newSelections.nose = 'Broad'
    else if (lowerDesc.includes('pointed') || lowerDesc.includes('pointy')) newSelections.nose = 'Pointed'
    else if (lowerDesc.includes('flat')) newSelections.nose = 'Flat'
    else if (lowerDesc.includes('long')) newSelections.nose = 'Long'
    
    // Parse lips
    if (lowerDesc.includes('thin')) newSelections.lips = 'Thin'
    else if (lowerDesc.includes('thick')) newSelections.lips = 'Thick'
    else if (lowerDesc.includes('medium')) newSelections.lips = 'Medium'
    
    // Parse face shape
    if (lowerDesc.includes('round')) newSelections.faceShape = 'Round'
    else if (lowerDesc.includes('oval')) newSelections.faceShape = 'Oval'
    else if (lowerDesc.includes('square')) newSelections.faceShape = 'Square'
    else if (lowerDesc.includes('long')) newSelections.faceShape = 'Long'
    
    return newSelections
  }

  const handleInitialGenerate = () => {
    if (!description.trim()) return
    setIsGenerating(true)
    
    // Parse description and set features
    const parsedFeatures = parseDescription(description)
    setSelections(parsedFeatures)
    
    setTimeout(() => {
      setGeneratedImage(true)
      setIsGenerating(false)
      setStep('generated')
    }, 2000)
  }

  const handleRefine = () => {
    setStep('refinement')
  }

  const handleFinalGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      navigate('/result')
    }, 1500)
  }

  const handleReset = () => {
    setStep('description')
    setDescription('')
    setSelections({ hair: '', eyes: '', nose: '', lips: '', faceShape: '' })
    setGeneratedImage(null)
  }

  const getSelectionCount = () => {
    return Object.values(selections).filter(s => s !== '').length
  }

  const getFaceShapeClass = () => {
    const shape = selections.faceShape?.toLowerCase()
    return shape ? `face-shape-${shape}` : 'face-shape-round'
  }

  const getHairClass = () => {
    const hair = selections.hair?.toLowerCase().replace(' ', '')
    return hair || 'short'
  }

  // Render face preview based on current state
  const renderFacePreview = () => {
    const hasContent = step === 'generated' || step === 'refinement' || getSelectionCount() > 0
    
    return (
      <div className={`face-canvas ${hasContent ? 'has-content' : ''}`}>
        {!hasContent ? (
          <div className="face-placeholder">
            <div className="face-placeholder-icon">
              <MessageSquare size={40} />
            </div>
            <p>Enter a description to generate sketch</p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--color-text-muted)' }}>
              Describe the suspect's appearance
            </p>
          </div>
        ) : (
          <div className="face-composite">
            <div className={`face-base ${getFaceShapeClass()}`}>
              {/* Ears */}
              {(selections.faceShape || step === 'generated') && (
                <div className="face-ears">
                  <div className="face-ear left"></div>
                  <div className="face-ear right"></div>
                </div>
              )}

              {/* Hair */}
              {(selections.hair || step === 'generated') && selections.hair !== 'Bald' && (
                <div className={`face-hair ${getHairClass()}`}></div>
              )}
              
              {/* Eyebrows */}
              {(selections.eyes || step === 'generated') && (
                <div className="face-eyebrows">
                  <div className="face-eyebrow"></div>
                  <div className="face-eyebrow"></div>
                </div>
              )}
              
              {/* Eyes */}
              {(selections.eyes || step === 'generated') && (
                <div className="face-eyes">
                  <div className="face-eye">
                    <div className="face-eye-highlight"></div>
                  </div>
                  <div className="face-eye">
                    <div className="face-eye-highlight"></div>
                  </div>
                </div>
              )}
              
              {/* Nose */}
              {(selections.nose || step === 'generated') && (
                <div className="face-nose">
                  <div className="face-nostrils">
                    <div className="face-nostril"></div>
                    <div className="face-nostril"></div>
                  </div>
                </div>
              )}
              
              {/* Lips */}
              {(selections.lips || step === 'generated') && (
                <div className="face-lips"></div>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Sketch Builder</h1>
        <p className="page-subtitle">
          {step === 'description' && 'Describe the suspect to generate initial sketch'}
          {step === 'generated' && 'Review the generated sketch'}
          {step === 'refinement' && 'Refine features to improve accuracy'}
        </p>
      </div>

      {/* Progress Steps */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '1rem', 
        marginBottom: '2rem' 
      }}>
        {[
          { id: 'description', label: 'Description', icon: MessageSquare },
          { id: 'generated', label: 'Generated', icon: Sparkles },
          { id: 'refinement', label: 'Refinement', icon: SlidersHorizontal }
        ].map((s, idx) => {
          const Icon = s.icon
          const isActive = step === s.id || (step === 'refinement' && s.id === 'generated')
          const isCompleted = (step === 'generated' && s.id === 'description') || 
                             (step === 'refinement' && (s.id === 'description' || s.id === 'generated'))
          
          return (
            <div key={s.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '0.75rem 1.25rem',
              background: isActive ? 'rgba(0, 212, 255, 0.1)' : 'var(--color-bg-secondary)',
              border: `1px solid ${isActive ? 'var(--color-cyan)' : 'var(--color-border)'}`,
              borderRadius: '8px',
              color: isActive ? 'var(--color-cyan)' : isCompleted ? 'var(--color-success)' : 'var(--color-text-muted)'
            }}>
              {isCompleted ? <Check size={16} /> : <Icon size={16} />}
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{s.label}</span>
              {idx < 2 && (
                <ArrowRight size={14} style={{ marginLeft: '0.5rem', opacity: 0.5 }} />
              )}
            </div>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="sketch-builder">
        {/* Left Panel - Input/Features */}
        <div className="features-panel">
          
          {/* Step 1: Description Input */}
          {step === 'description' && (
            <div className="feature-section">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <MessageSquare size={18} style={{ color: 'var(--color-cyan)' }} />
                <span className="feature-title">Witness Description</span>
              </div>
              
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the suspect's appearance...&#10;&#10;Example: Male, approximately 30 years old, short black hair, sharp eyes, pointed nose, thin lips, oval face shape..."
                style={{
                  width: '100%',
                  minHeight: '200px',
                  padding: '1rem',
                  background: 'var(--color-bg-secondary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  color: 'var(--color-text-primary)',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              />
              
              <div style={{ 
                marginTop: '1rem',
                padding: '1rem',
                background: 'rgba(0, 212, 255, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(0, 212, 255, 0.2)'
              }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  <AlertCircle size={14} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--color-cyan)' }} />
                  Include details about: hair, eyes, nose, lips, face shape, age, gender
                </p>
              </div>
              
              <button 
                className="btn btn-primary btn-large"
                onClick={handleInitialGenerate}
                disabled={!description.trim() || isGenerating}
                style={{ width: '100%', marginTop: '1.5rem' }}
              >
                {isGenerating ? (
                  <>
                    <div className="loading-spinner" style={{ width: '20px', height: '20px' }} />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Generate Initial Sketch
                  </>
                )}
              </button>
            </div>
          )}

          {/* Step 2: Generated - Options */}
          {step === 'generated' && (
            <div className="feature-section">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sparkles size={18} style={{ color: 'var(--color-cyan)' }} />
                <span className="feature-title">Generated Sketch</span>
              </div>
              
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                AI has generated an initial sketch based on your description. 
                Is this accurate? If not, you can refine specific features.
              </p>
              
              <button 
                className="btn btn-secondary btn-large"
                onClick={handleRefine}
                style={{ width: '100%', marginBottom: '1rem' }}
              >
                <SlidersHorizontal size={20} />
                Refine Features
              </button>
              
              <button 
                className="btn btn-primary btn-large"
                onClick={handleFinalGenerate}
                disabled={isGenerating}
                style={{ width: '100%', marginBottom: '1rem' }}
              >
                {isGenerating ? (
                  <>
                    <div className="loading-spinner" style={{ width: '20px', height: '20px' }} />
                    Processing...
                  </>
                ) : (
                  <>
                    <Check size={20} />
                    This Looks Correct
                  </>
                )}
              </button>
              
              <button 
                className="btn btn-outline"
                onClick={handleReset}
                style={{ width: '100%' }}
              >
                <RefreshCw size={18} />
                Start Over
              </button>
            </div>
          )}

          {/* Step 3: Refinement - Feature Selection */}
          {step === 'refinement' && (
            <>
              <div style={{ 
                background: 'var(--gradient-cyan)', 
                padding: '1rem', 
                borderRadius: '12px',
                marginBottom: '1.5rem'
              }}>
                <p style={{ color: 'white', fontSize: '0.9rem', fontWeight: 500 }}>
                  Select specific features to correct the sketch
                </p>
              </div>

              {/* Hair Section */}
              <div className="feature-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Palette size={18} style={{ color: 'var(--color-cyan)' }} />
                  <span className="feature-title">Hair Style</span>
                </div>
                <div className="feature-options">
                  {FEATURES.hair.map(hair => (
                    <button
                      key={hair}
                      className={`feature-btn ${selections.hair === hair ? 'selected' : ''}`}
                      onClick={() => selectFeature('hair', hair)}
                    >
                      {selections.hair === hair && <Check size={12} style={{ marginRight: '4px' }} />}
                      {hair}
                    </button>
                  ))}
                </div>
              </div>

              {/* Eyes Section */}
              <div className="feature-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Eye size={18} style={{ color: 'var(--color-cyan)' }} />
                  <span className="feature-title">Eyes</span>
                </div>
                <div className="feature-options">
                  {FEATURES.eyes.map(eyes => (
                    <button
                      key={eyes}
                      className={`feature-btn ${selections.eyes === eyes ? 'selected' : ''}`}
                      onClick={() => selectFeature('eyes', eyes)}
                    >
                      {selections.eyes === eyes && <Check size={12} style={{ marginRight: '4px' }} />}
                      {eyes}
                    </button>
                  ))}
                </div>
              </div>

              {/* Nose Section */}
              <div className="feature-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <CircleDot size={18} style={{ color: 'var(--color-cyan)' }} />
                  <span className="feature-title">Nose</span>
                </div>
                <div className="feature-options">
                  {FEATURES.nose.map(nose => (
                    <button
                      key={nose}
                      className={`feature-btn ${selections.nose === nose ? 'selected' : ''}`}
                      onClick={() => selectFeature('nose', nose)}
                    >
                      {selections.nose === nose && <Check size={12} style={{ marginRight: '4px' }} />}
                      {nose}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lips Section */}
              <div className="feature-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Smile size={18} style={{ color: 'var(--color-cyan)' }} />
                  <span className="feature-title">Lips</span>
                </div>
                <div className="feature-options">
                  {FEATURES.lips.map(lips => (
                    <button
                      key={lips}
                      className={`feature-btn ${selections.lips === lips ? 'selected' : ''}`}
                      onClick={() => selectFeature('lips', lips)}
                    >
                      {selections.lips === lips && <Check size={12} style={{ marginRight: '4px' }} />}
                      {lips}
                    </button>
                  ))}
                </div>
              </div>

              {/* Face Shape Section */}
              <div className="feature-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Square size={18} style={{ color: 'var(--color-cyan)' }} />
                  <span className="feature-title">Face Shape</span>
                </div>
                <div className="feature-options">
                  {FEATURES.faceShape.map(shape => (
                    <button
                      key={shape}
                      className={`feature-btn ${selections.faceShape === shape ? 'selected' : ''}`}
                      onClick={() => selectFeature('faceShape', shape)}
                    >
                      {selections.faceShape === shape && <Check size={12} style={{ marginRight: '4px' }} />}
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                className="btn btn-outline"
                onClick={() => setSelections({ hair: '', eyes: '', nose: '', lips: '', faceShape: '' })}
                style={{ width: '100%', marginBottom: '1rem' }}
              >
                <RefreshCw size={18} />
                Reset Features
              </button>
              
              <button 
                className="btn btn-primary btn-large"
                onClick={handleFinalGenerate}
                disabled={getSelectionCount() < 3 || isGenerating}
                style={{ width: '100%' }}
              >
                {isGenerating ? (
                  <>
                    <div className="loading-spinner" style={{ width: '20px', height: '20px' }} />
                    Generating...
                  </>
                ) : (
                  <>
                    <ArrowRight size={20} />
                    Generate Final Sketch
                  </>
                )}
              </button>
              
              {getSelectionCount() < 3 && (
                <p style={{ 
                  textAlign: 'center', 
                  marginTop: '1rem',
                  fontSize: '0.85rem',
                  color: 'var(--color-warning)'
                }}>
                  Select at least 3 features
                </p>
              )}
            </>
          )}
        </div>

        {/* Right Panel - Canvas */}
        <div className="canvas-panel">
          {renderFacePreview()}

          {/* Description Display (only in generated/refinement steps) */}
          {(step === 'generated' || step === 'refinement') && (
            <div style={{ 
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'var(--color-bg-secondary)',
              borderRadius: '12px',
              border: '1px solid var(--color-border)'
            }}>
              <p style={{ 
                fontSize: '0.8rem', 
                color: 'var(--color-text-muted)', 
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Original Description
              </p>
              <p style={{ 
                color: 'var(--color-text-secondary)', 
                fontSize: '0.9rem',
                fontStyle: 'italic',
                lineHeight: '1.5'
              }}>
                "{description}"
              </p>
            </div>
          )}

          {/* Feature Selection Summary (only in refinement step) */}
          {step === 'refinement' && (
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ 
                fontSize: '0.85rem', 
                color: 'var(--color-text-secondary)', 
                marginBottom: '1rem',
                textAlign: 'center'
              }}>
                Selected Features ({getSelectionCount()}/5)
              </p>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem',
                justifyContent: 'center'
              }}>
                {Object.entries(selections).map(([key, value]) => 
                  value && (
                    <span 
                      key={key}
                      style={{ 
                        background: 'var(--gradient-cyan)',
                        color: 'white',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 500
                      }}
                    >
                      {key}: {value}
                    </span>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SketchBuilder
