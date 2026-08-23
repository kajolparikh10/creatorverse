import { Link } from 'react-router-dom'

const Card = ({ id, name, url, description, imageURL }) => {
  // darken the creator image and use it as the card background
  const bg = imageURL
    ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.8)), url(${imageURL})` }
    : {}

  return (
    <div className="card" style={bg}>
      <div className="card-content">
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="card-actions">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <button className="visit">🔗 Visit</button>
          </a>
          <Link to={`/creator/${id}`}><button>ℹ️ More</button></Link>
          <Link to={`/edit/${id}`}><button>✏️ Edit</button></Link>
        </div>
      </div>
    </div>
  )
}

export default Card