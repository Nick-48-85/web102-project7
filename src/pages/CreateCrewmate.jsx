import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const roles = ['Driver', 'Gunman', 'Hacker', 'Lookout']
const skills = ['Rookie', 'Veteran', 'Elite', 'Legend']
const specialties = ['Speed', 'Stealth', 'Brute Force', 'Tech']

const CreateCrewmate = () => {
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState({
    name: '',
    role: '',
    skill: '',
    specialty: '',
  })

  const handleChange = (e) => {
    setCrewmate((prev) => ({ ...prev, name: e.target.value }))
  }

  const handleSelect = (field, value) => {
    setCrewmate((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!crewmate.name || !crewmate.role || !crewmate.skill || !crewmate.specialty) {
      alert('Please fill out all fields before submitting.')
      return
    }

    await supabase
      .from('Crewmates')
      .insert({
        name: crewmate.name,
        role: crewmate.role,
        skill: crewmate.skill,
        specialty: crewmate.specialty,
      })
      .select()

    navigate('/gallery')
  }

  return (
    <div className="form-page">
      <h1>Add a Crew Member</h1>
      <p className="subtitle">Recruit someone new for your heist crew.</p>

      <div className="form-card">
        <form onSubmit={handleSubmit}>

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
            <button type="submit" className="btn btn-primary">Recruit Member</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/gallery')}>
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default CreateCrewmate
