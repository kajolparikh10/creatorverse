import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../client'

const AddCreator = ()=> {
  const navigate = useNavigate()
  const [creator, setCreator] = useState({ name: '', url: '', description: '', imageURL: '' })

  const handleChange = (e)=> {
    const { name, value } = e.target
    setCreator((prev) => ({ ...prev, [name]: value }))
  }

  const addCreator = async ()=> {
    await supabase.from('creators').insert(creator)
    navigate('/')
  }

  return (
    <div className="form-page">
      <h1>Add a Creator</h1>
      <label>Name</label>
      <input name="name" value={creator.name} onChange={handleChange} autoComplete="off" />
      <label>URL</label>
      <input name="url" value={creator.url} onChange={handleChange} autoComplete="off" />
      <label>Description</label>
      <textarea name="description" value={creator.description} onChange={handleChange} autoComplete="off" />
      <label>Image URL (optional)</label>
      <input name="imageURL" value={creator.imageURL} onChange={handleChange} autoComplete="off" />
      <div className="form-actions">
        <button onClick={addCreator}>Submit</button>
        <Link to="/"><button className="secondary">Cancel</button></Link>
      </div>
    </div>
  )
}

export default AddCreator