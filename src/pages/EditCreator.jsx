import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'

const EditCreator = ()=> {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState({ name: '', url: '', description: '', imageURL: '' })
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(()=> {
    const fetchCreator = async ()=> {
      const { data, error } = await supabase
        .from('creators').select().eq('id', id).single()
      if (error) console.log(error)
      else setCreator(data)
    }
    fetchCreator()
  }, [id])

  const handleChange = (e)=> {
    const { name, value } = e.target
    setCreator((prev) => ({ ...prev, [name]: value }))
  }

  const updateCreator = async ()=> {
    await supabase.from('creators').update(creator).eq('id', id)
    navigate('/')
  }

  const deleteCreator = async ()=> {
    await supabase.from('creators').delete().eq('id', id)
    navigate('/')
  }

  return (
    <div className="form-page">
      <h1>Edit Creator</h1>
      <label>Name</label>
      <input name="name" value={creator.name} onChange={handleChange} />
      <label>URL</label>
      <input name="url" value={creator.url} onChange={handleChange} />
      <label>Description</label>
      <textarea name="description" value={creator.description} onChange={handleChange} />
      <label>Image URL (optional)</label>
      <input name="imageURL" value={creator.imageURL} onChange={handleChange} />
      <div className="form-actions">
        <button onClick={updateCreator}>Update</button>
        <button className="delete" onClick={() => setShowConfirm(true)}>Delete</button>
        <Link to="/"><button className="secondary">Cancel</button></Link>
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

export default EditCreator