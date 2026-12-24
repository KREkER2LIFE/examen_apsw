import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, onToggle }) {
  const saved = services.filter(service => favorites.includes(service.id))
  return <>
    <h1>Servicii favorite</h1>
    {saved.length === 0 ? <>
      <p>Nu ai salvat încă niciun serviciu.</p>
      <Link to="/">Vezi catalogul</Link>
    </> : <div className="grid">
      {saved.map(service => <ServiceCard key={service.id} service={service}
        isFavorite onToggle={onToggle} />)}
    </div>}
  </>
}
