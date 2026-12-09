import { hero, profile } from '../data/profile'

// Enterprise home screen — a confident statement leads, the name rides as a
// byline, the photo anchors it. No typing gimmicks: still, deliberate copy.
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-statement">{hero.statement}</h1>
          <p className="hero-sub">{hero.subcopy}</p>

          <p className="hero-byline">
            <strong>{hero.byline}</strong>
            <span className="hero-byline-sep" aria-hidden="true">—</span>
            <span className="hero-roles">{hero.roles.join(' · ')}</span>
          </p>

          <div className="hero-btns">
            {hero.ctas.map((cta) => (
              <a
                key={cta.label}
                className={`btn ${cta.style === 'primary' ? 'btn-primary' : 'btn-outline'}`}
                href={cta.href}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-box">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} />
            ) : (
              <span className="hero-initials" aria-hidden="true">{profile.initials}</span>
            )}
          </div>
        </div>
      </div>

      {/* Trust strip — the organizations the work has run through */}
      <div className="hero-orgs">
        <span className="hero-orgs-label">{hero.orgsLabel}</span>
        <ul className="hero-orgs-list">
          {hero.orgs.map((org) => (
            <li key={org}>{org}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
