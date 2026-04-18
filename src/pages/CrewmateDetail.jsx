import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'

const skillThreat = { Rookie: 25, Veteran: 50, Elite: 75, Legend: 100 }

const roleEmoji = {
  Driver: '🚗',
  Gunman: '🔫',
  Hacker: '💻',
  Lookout: '👁️',
}

const roleColor = {
  Driver: '#f6ad55',
  Gunman: '#fc8181',
  Hacker: '#68d391',
  Lookout: '#90cdf4',
}

const roleDescriptions = {
  Driver: 'The getaway specialist. When things go south, everyone is counting on this member to get the crew out alive. No panic, just pedal.',
  Gunman: 'The muscle. Armed and dangerous, this crew member handles security, guards, and anyone else who gets in the way.',
  Hacker: 'The brains behind the breach. From cracking vault codes to killing cameras, this member makes the impossible possible.',
  Lookout: 'Eyes everywhere. Monitoring police scanners, CCTV feeds, and escape routes — this member keeps the crew one step ahead.',
}

const specialtyBonuses = {
  Speed: 'Can reduce escape time by up to 30%.',
  Stealth: 'Lowers detection chance during the approach.',
  'Brute Force': 'Increases damage output and crowd control.',
  Tech: 'Reduces hack time and equipment failure rate.',
}

const CrewmateDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState(null)

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data } = await supabase
        .from('Crewmates')
        .select()
        .eq('id', id)
        .single()

      setCrewmate(data)
    }

    fetchCrewmate()
  }, [id])

  if (!crewmate) {
    return <div style={{ textAlign: 'center', color: '#888', marginTop: '60px' }}>Loading...</div>
  }

  const threat = skillThreat[crewmate.skill] || 0

  return (
    <div className="detail-page">
      <Link to="/gallery" className="back-link">← Back to Crew</Link>

      <div className="detail-header">
        <div
          className="detail-avatar"
          style={{ backgroundColor: `${roleColor[crewmate.role]}22` }}
        >
          {roleEmoji[crewmate.role] || '👤'}
        </div>
        <div className="detail-header-info">
          <h1>{crewmate.name}</h1>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge badge-role">{crewmate.role}</span>
            <span className="badge badge-skill">{crewmate.skill}</span>
            <span className="badge badge-specialty">{crewmate.specialty}</span>
          </div>
        </div>
      </div>

      <div className="detail-card">
        <h2>Stats</h2>

        <div className="detail-stat-row">
          <span className="detail-stat-label">Role</span>
          <span className="detail-stat-value" style={{ color: roleColor[crewmate.role] }}>
            {roleEmoji[crewmate.role]} {crewmate.role}
          </span>
        </div>

        <div className="detail-stat-row">
          <span className="detail-stat-label">Skill Level</span>
          <span className="detail-stat-value">{crewmate.skill}</span>
        </div>

        <div className="detail-stat-row">
          <span className="detail-stat-label">Specialty</span>
          <span className="detail-stat-value">{crewmate.specialty}</span>
        </div>

        <div className="detail-stat-row">
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="detail-stat-label">Threat Level</span>
              <span className="detail-stat-value">{threat}%</span>
            </div>
            <div className="threat-bar-track">
              <div className="threat-bar-fill" style={{ width: `${threat}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="detail-card">
        <h2>Role Intel</h2>
        <p className="detail-description">{roleDescriptions[crewmate.role]}</p>
      </div>

      <div className="detail-card">
        <h2>Specialty Bonus</h2>
        <p className="detail-description">
          <strong style={{ color: '#90cdf4' }}>{crewmate.specialty}:</strong>{' '}
          {specialtyBonuses[crewmate.specialty]}
        </p>
      </div>

      <div className="detail-actions">
        <button className="btn btn-primary" onClick={() => navigate(`/edit/${crewmate.id}`)}>
          ✏️ Edit Member
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/gallery')}>
          ← Back to Crew
        </button>
      </div>
    </div>
  )
}

export default CrewmateDetail
