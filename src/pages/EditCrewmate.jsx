import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const roles = ['Driver', 'Gunman', 'Hacker', 'Lookout']
const skills = ['Rookie', 'Veteran', 'Elite', 'Legend']
const specialties = ['Speed', 'Stealth', 'Brute Force', 'Tech']

const EditCrewmate = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState({
    name: '',
    role: '',
    skill: '',
    specialty: '',
  })
  const [original, setOriginal] = useState(null)

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data } = await supabase
        .from('Crewmates')
        .select()
        .eq('id', id)
        .single()

      if (data) {
        setCrewmate({ name: data.name, role: data.role, skill: data.skill, specialty: data.specialty })
        setOriginal(data)
      }
    }

    fetchCrewmate()
  }, [id])

  const handleChange = (e) => {
    setCrewmate((prev) => ({ ...prev, name: e.target.value }))
  }

  const handleSelect = (field, value) => {
    setCrewmate((prev) => ({ ...prev, [field]: value }))
  }

  const updateCrewmate = async (e) => {
    e.preventDefault()
    await supabase
      .from('Crewmates')
      .update({ name: crewmate.name, role: crewmate.role, skill: crewmate.skill, specialty: crewmate.specialty })
      .eq('id', id)

    navigate('/gallery')
  }

  // DELETE crewmate
  const deleteCrewmate = async (e) => {
    e.preventDefault()
    await supabase
      .from('Crewmates')
      .delete()
      .eq('id', id)

    navigate('/gallery')
  }

  return (
    <div className="form-page">
      <h1>Edit Crew Member</h1>
      <p className="subtitle">Update this member's details or remove them from the crew.</p>

      {original && (
        <div className="current-info">
          Current: <span>{original.name}</span> · <span>{original.role}</span> · <span>{original.skill}</span> · <span>{original.specialty}</span>
        </div>
      )}

      <div className="form-card">
        <form onSubmit={updateCrewmate}>

          <div className="form-group">
            <label>Member Name</label>
            <input
              type="text"
              placeholder="Enter crew member's name..."
              value={crewmate.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <div className="attribute-options">
              {roles.map((r) => (
                <div
                  key={r}
                  className={`attribute-option ${crewmate.role === r ? 'selected' : ''}`}
                  onClick={() => handleSelect('role', r)}
                >
                  {r}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Skill Level</label>
            <div className="attribute-options">
              {skills.map((s) => (
                <div
                  key={s}
                  className={`attribute-option ${crewmate.skill === s ? 'selected' : ''}`}
                  onClick={() => handleSelect('skill', s)}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Specialty</label>
            <div className="attribute-options">
              {specialties.map((sp) => (
                <div
                  key={sp}
                  className={`attribute-option ${crewmate.specialty === sp ? 'selected' : ''}`}
                  onClick={() => handleSelect('specialty', sp)}
                >
                  {sp}
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Update Member</button>
            <button type="button" className="btn btn-danger" onClick={deleteCrewmate}>
              Remove from Crew
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/gallery')}>
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default EditCrewmate
