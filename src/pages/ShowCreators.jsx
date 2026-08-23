import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../client'
import Card from '../components/Card'

const ShowCreators= ()=> {
  const [creators, setCreators] = useState([])

  useEffect(()=> {
    const fetchCreators = async ()=> {
      const { data, error } = await supabase.from('creators').select()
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
          <Link to="/"><button>VIEW ALL CREATORS</button></Link>
          <Link to="/add"><button>ADD A CREATOR</button></Link>
        </div>
      </div>

      <div className="card-grid">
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