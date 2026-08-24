import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import Card from '../components/Card'

const ShowCreators= ()=> {
  const [creators, setCreators] = useState([])

  useEffect(()=> {
    const fetchCreators = async ()=> {
    const { data, error } = await supabase.from('creators').select().order('id', { ascending: false })
      if (error) console.log(error)
      else setCreators(data)
    }
    fetchCreators()
  }, [])

  return (
    <div>
      <div className="hero">
        <h1>CREATORVERSE</h1>
        <div className="hero-buttons">
          <button onClick={() => document.getElementById('creators').scrollIntoView({ behavior: 'smooth' })}>VIEW ALL CREATORS</button>
          <Link to="/add"><button>ADD A CREATOR</button></Link>
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path fill="#ffe4d1" d="M0,64 C288,120 576,16 864,48 C1152,80 1296,112 1440,72 L1440,120 L0,120 Z" />
      </svg>
      <div className="card-grid" id="creators">
        {creators && creators.length > 0 ? (
          creators.map((c) => (
            <Card key={c.id} id={c.id} name={c.name} url={c.url}
              description={c.description} imageURL={c.imageURL} />
          ))
        ) : (
          <h2 className="empty">No creators yet. Add one to get started!</h2>
        )}
      </div>
    </div>
  )
}

export default ShowCreators