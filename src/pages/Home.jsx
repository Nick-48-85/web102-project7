import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../client'

const Home = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const fetchCount = async () => {
      const { count } = await supabase
        .from('Crewmates')
        .select('*', { count: 'exact', head: true })
      setCount(count || 0)
    }
    fetchCount()
  }, [])

  return (
    <div className="home">
      <h1>🔫 THE HEIST CREW</h1>
      <p>
        Assemble your perfect GTA Online heist crew. Add your members, assign their roles,
        and build the most feared squad in Los Santos.
      </p>

      <div className="home-buttons">
        <Link to="/create" className="btn btn-primary">+ Add a Member</Link>
        <Link to="/gallery" className="btn btn-secondary">View My Crew</Link>
      </div>

      <div className="home-stats">
        <div className="stat-card">
          <div className="stat-value">{count}</div>
          <div className="stat-label">Crew Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">4</div>
          <div className="stat-label">Available Roles</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">4</div>
          <div className="stat-label">Skill Tiers</div>
        </div>
      </div>
    </div>
  )
}

export default Home
