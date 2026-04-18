import { useNavigate } from 'react-router-dom'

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

const CrewmateCard = ({ crewmate }) => {
  const navigate = useNavigate()

  return (
    <div className="crewmate-card" onClick={() => navigate(`/crewmate/${crewmate.id}`)}>
      <div
        className="card-avatar"
        style={{ backgroundColor: `${roleColor[crewmate.role]}22`, border: `2px solid ${roleColor[crewmate.role]}44` }}
      >
        {roleEmoji[crewmate.role] || '👤'}
      </div>

      <div className="card-name">{crewmate.name}</div>

      <div className="card-badges">
        <span className="badge badge-role">{crewmate.role}</span>
        <span className="badge badge-skill">{crewmate.skill}</span>
        <span className="badge badge-specialty">{crewmate.specialty}</span>
      </div>

      <button
        className="card-edit-btn"
        onClick={(e) => {
          e.stopPropagation()
          navigate(`/edit/${crewmate.id}`)
        }}
      >
        ✏️ Edit Member
      </button>
    </div>
  )
}

export default CrewmateCard
