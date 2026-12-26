// Étoiles par demi-points. Avec onChange, elles deviennent cliquables.
export default function Stars({ value, onChange }) {
  return (
    <div className="stars" role={onChange ? 'group' : 'img'} aria-label={`Note : ${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="star" style={{ '--fill': `${Math.max(0, Math.min(1, value - n + 1)) * 100}%` }}>
          ★
          {onChange &&
            [n - 0.5, n].map((v) => (
              <button type="button" key={v} aria-label={`${v} sur 5`} aria-pressed={value === v} onClick={() => onChange(v)} />
            ))}
        </span>
      ))}
    </div>
  )
}
