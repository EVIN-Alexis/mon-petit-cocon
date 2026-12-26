import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import { img, src } from '../lib/assets.js'

const links = [
  ['/', 'home', 'Accueil'],
  ['/the', 'the', 'Thé'],
  ['/lecture', 'lecture', 'Lecture'],
  ['/cinema', 'cinema', 'Cinéma'],
]

export default function Layout({ profile }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">
          <img src={img.logo} alt="" />
          <span>mon petit cocon ♡</span>
        </Link>
        <div className="account">
          <button onClick={() => setOpen(!open)} aria-expanded={open}>
            {profile.photo ? <img src={src(profile.photo)} alt="" /> : <img src={img.logo} alt="" />}
            <span>Mon profil ⌄</span>
          </button>
          {open && (
            <Link to="/profil" className="menu" onClick={() => setOpen(false)}>
              Voir mon profil ♡
            </Link>
          )}
        </div>
      </header>

      <nav className="sidebar">
        {links.map(([to, icon, label]) => (
          <NavLink key={to} to={to} end>
            <Icon name={icon} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* key : relance la transition à chaque changement de page */}
      <main className="content" key={pathname}>
        <Outlet />
      </main>
    </div>
  )
}
