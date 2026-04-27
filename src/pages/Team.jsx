import { Users, Award, GraduationCap } from 'lucide-react'

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Ravikumar Hugar',
    role: 'Project Lead & AI Developer',
    initials: 'RH',
    image: '/team/ravikumar.jpeg'
  },
  {
    id: 2,
    name: 'Sachidananda Nayak',
    role: 'Frontend Developer',
    initials: 'SN',
    image: '/team/sachidananda.jpeg',
    imgPosition: 'center 30%'
  },
  {
    id: 3,
    name: 'Mohammed Waqas',
    role: 'Backend Developer',
    initials: 'MW',
    image: '/team/mohammed.jpeg',
    imgPosition: 'center 30%'
  },
  {
    id: 4,
    name: 'Sairaj Serigara',
    role: 'UI/UX Designer',
    initials: 'SS',
    image: '/team/sairaj.jpeg'
  }
]

function Team() {
  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Our Team</h1>
        <p className="page-subtitle">
          Meet the minds behind the Forensic Face Sketch System
        </p>
      </div>

      {/* Project Info Card */}
      <div className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: 'var(--gradient-cyan)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
          color: 'white'
        }}>
          <Users size={40} />
        </div>
        <h2 style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: '1.3rem', 
          marginBottom: '0.75rem' 
        }}>
          Forensic Face Sketch Project
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          A comprehensive AI-based criminal identification system developed 
          as a capstone project for academic year 2023-2024.
        </p>
      </div>

      {/* Team Grid */}
      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="team-card">
            {/* Avatar */}
            <div className="team-avatar" style={{ overflow: 'hidden', padding: 0 }}>
              <img 
                src={member.image} 
                alt={member.name}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  objectPosition: member.imgPosition || 'center center',
                  borderRadius: '50%'
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.textContent = member.initials
                }}
              />
            </div>
            
            {/* Name */}
            <h3 className="team-name">{member.name}</h3>
            
            {/* Role */}
            <p className="team-role">{member.role}</p>

            {/* Role Icon */}
            <div style={{ 
              marginTop: '1rem',
              color: 'var(--color-cyan)'
            }}>
              {member.role.includes('AI') && <Award size={20} />}
              {member.role.includes('Frontend') && <Users size={20} />}
              {member.role.includes('Backend') && <GraduationCap size={20} />}
              {member.role.includes('UI/UX') && <Users size={20} />}
            </div>
          </div>
        ))}
      </div>

      {/* Guidance Section */}
      <div className="guidance-note">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '0.75rem'
        }}>
          <GraduationCap size={24} style={{ color: 'var(--color-cyan)' }} />
          <span className="guidance-text" style={{ fontSize: '1.1rem' }}>
            Under Guidance of
          </span>
        </div>
        <h3 style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: '1.5rem', 
          color: 'var(--color-text-primary)',
          marginBottom: '0.5rem'
        }}>
          Ms. Sahana
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          Faculty Mentor & Project Guide
        </p>
      </div>

      {/* Acknowledgments */}
      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <h3 style={{ 
          fontFamily: 'var(--font-display)', 
          color: 'var(--color-cyan)',
          fontSize: '1.1rem',
          marginBottom: '1rem'
        }}>
          Acknowledgments
        </h3>
        <p style={{ 
          color: 'var(--color-text-secondary)', 
          fontSize: '0.9rem',
          lineHeight: '1.8',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          We would like to express our sincere gratitude to Ms. Sahana for her 
          invaluable guidance and support throughout this project. We also thank 
          our institution for providing the necessary resources and environment 
          to develop this forensic identification system. Special thanks to all 
          faculty members who contributed their expertise to make this project a success.
        </p>
      </div>
    </div>
  )
}

export default Team
