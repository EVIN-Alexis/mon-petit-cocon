import { Link } from 'react-router-dom'
import { img } from '../lib/assets.js'

const cards = [
  ['/the', 'ico-the', 'Thé', 'Mes découvertes'],
  ['/lecture', 'ico-lecture', 'Lecture', 'Mes lectures'],
  ['/cinema', 'ico-cinema', 'Cinéma', 'Mon univers'],
]

export default function Home() {
  return (
    <div className="home">
      <div className="salon" style={{ '--salon': `url(${img.salon})` }}>
        <div className="scene" role="img" aria-label="Un salon cosy où dort un petit chat" />
        <div className="bubble">
          <span>♡</span>
          <h1>Bienvenue chez moi ♡</h1>
          <p>Un petit endroit pour garder toutes les choses que j’aime.</p>
        </div>
        <div className="home-cards">
          {cards.map(([to, icon, title, sub]) => (
            <Link key={to} to={to} className="home-card">
              <img src={img[icon]} alt="" />
              <strong>{title}</strong>
              <small>{sub} ♡</small>
              <b aria-hidden="true">›</b>
            </Link>
          ))}
        </div>
      </div>
      <img className="home-cat" src={img['chat-accueil']} alt="" />
    </div>
  )
}
