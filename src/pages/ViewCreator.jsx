import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'

const ViewCreator = ()=> {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    const fetchCreator = async ()=> {
      const { data, error } = await supabase
        .from('creators').select().eq('id', id).single()
      if (error) console.log(error)
      else setCreator(data)
    }
    fetchCreator()
  }, [id])

  const deleteCreator = async ()=> {
    await supabase.from('creators').delete().eq('id', id)
    navigate('/')
  }

  if (!creator) return <h2 className="empty">Loading...</h2>

  return (
    <div className="detail">
      {creator.imageURL && <img src={creator.imageURL} alt={creator.name} />}
      <h1>{creator.name}</h1>
      <a href={creator.url} target="_blank" rel="noopener noreferrer">{creator.url}</a>
      <p>{creator.description}</p>
      <div className="detail-actions">
        <Link to={`/edit/${creator.id}`}><button>✏️ Edit</button></Link>
        <button className="delete" onClick={() => setShowConfirm(true)}>🗑️ Delete</button>
        <Link to="/"><button className="secondary">← Back</button></Link>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Hold on!</h2>
            <p>Are you sure you want to remove {creator.name} from your Creatorverse?</p>
            <div className="modal-actions">
              <button className="secondary" onClick={() => setShowConfirm(false)}>Never mind</button>
              <button className="delete" onClick={deleteCreator}>Yes, delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewCreator