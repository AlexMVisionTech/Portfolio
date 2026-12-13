import { about, profile } from '../data/profile'
import { MapPinIcon } from './Icons'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        <div className="about-img">
          {profile.aboutPhoto || profile.photo ? (
            <img src={profile.aboutPhoto || profile.photo} alt={profile.name} />
          ) : (
            <div className="fallback">
              <span aria-hidden="true">{profile.initials}</span>
            </div>
          )}

          {/* Floating identity card overlapping the photo */}
          <div className="about-id-card reveal">
            <span className="id-badge" aria-hidden="true">{profile.initials}</span>
            <div className="id-info">
              <strong>{profile.name}</strong>
              <p>{profile.role}</p>
              <p className="id-loc">
                <MapPinIcon size={12} /> {profile.location}
              </p>
            </div>
          </div>
        </div>

        <div className="about-content">
          <div className="section-header">
            <p>{about.eyebrow}</p>
            <h2>{about.title}</h2>
          </div>

          {/* Identity chips */}
          {about.roles?.length > 0 && (
            <div className="about-roles reveal">
              {about.roles.map((r) => (
                <span key={r}>{r}</span>
              ))}
            </div>
          )}

          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <p className="about-label reveal">Core Competencies</p>

          <div className="skills reveal">
            {about.skills.map((s) => (
              <div className="skill-name" key={s.name}>
                <p>{s.name}</p>
                <p>{s.pct}%</p>
                <div className="progress" style={{ '--bar': `${s.pct}%` }}>
                  <div className="progress-bar" role="progressbar" aria-valuenow={s.pct} aria-valuemin="0" aria-valuemax="100" aria-label={s.name}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Full toolkit — categorized chip rows from the CV */}
          {about.techStack?.length > 0 && (
            <>
              <p className="about-label reveal">Tech Stack</p>
              <div className="tech-stack reveal">
                {about.techStack.map((group) => (
                  <div className="tech-group" key={group.label}>
                    <span className="tech-group-label">{group.label}</span>
                    <div className="tech-chips">
                      {group.items.map((item) => (
                        <span className="tech-chip" key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="about-label reveal">The Journey</p>

          <ol className="journey reveal">
            {about.education.map((stop, i) => (
              <li
                className={`journey-stop ${stop.current ? 'journey-live' : ''}`}
                key={stop.title}
                style={{ '--i': i }}
              >
                <span className="journey-node" aria-hidden="true" />
                <div className="journey-line">
                  <h3>{stop.title}</h3>
                  <span className="journey-org">{stop.org}</span>
                  <span className={`journey-chip ${stop.current ? 'chip-live' : ''}`}>
                    {stop.current && <span className="chip-dot" aria-hidden="true" />}
                    {stop.current ? 'In Progress' : stop.period}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          <p className="about-label reveal">Along The Way</p>

          <div className="journey-badges reveal">
            {about.awards.map((a) => (
              <span className="badge-award" key={a}>{a}</span>
            ))}
            {about.languages.map((l) => (
              <span className="badge-lang" key={l}>{l}</span>
            ))}
          </div>

          <a href="#accomplishments" className="btn reveal">
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
