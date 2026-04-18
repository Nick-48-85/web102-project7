import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import CrewmateCard from '../components/CrewmateCard'

const CrewmateGallery = () => {
  const [crewmates, setCrewmates] = useState([])

  useEffect(() => {
    const fetchCrewmates = async () => {
      const { data } = await supabase
        .from('Crewmates')
        .select()
        .order('created_at', { ascending: false })

      setCrewmates(data || [])
    }

    fetchCrewmates()
  }, [])

  return (
    <div>
      <div className="gallery-header">
        <h1>My Crew ({crewmates.length})</h1>
        <Link to="/create" className="btn btn-primary">+ Add Member</Link>
      </div>

      {crewmates.length === 0 ? (
        <div className="empty-state">
          <h2>No crew members yet 😔</h2>
          <p style={{ marginBottom: '24px' }}>Your crew is empty. Start recruiting!</p>
          <Link to="/create" className="btn btn-primary">Recruit First Member</Link>
        </div>
      ) : (
        <div className="crew-grid">
          {crewmates.map((crewmate) => (
            <CrewmateCard key={crewmate.id} crewmate={crewmate} />
          ))}
        </div>
      )}
    </div>
  )
}

export default CrewmateGallery
