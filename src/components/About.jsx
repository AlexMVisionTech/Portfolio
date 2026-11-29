import { about, profile } from '../data/profile'
import {
  MapPinIcon,
  ShieldIcon,
  ChartIcon,
  SparkIcon,
  GradCapIcon,
  DatabaseIcon,
  TrophyIcon,
  GlobeIcon,
} from './Icons'

const JOURNEY_ICONS = {
  shield: ShieldIcon,
  chart: ChartIcon,
  spark: SparkIcon,
  cap: GradCapIcon,
  data: DatabaseIcon,
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        <div className="about-img">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.name} />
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

          <p className="about-label reveal">The Journey</p>

          <ol className="journey reveal">
            {about.education.map((stop, i) => {
              const Icon = JOURNEY_ICONS[stop.icon] || GradCapIcon
              return (
                <li
                  className={`journey-stop ${stop.current ? 'journey-live' : ''}`}
                  key={stop.title}
                  style={{ '--i': i }}
                >
                  <span className="journey-node" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <div className="journey-line">
                    <h3>{stop.title}</h3>
                    <span className="journey-org">{stop.org}</span>
                    <span className={`journey-chip ${stop.current ? 'chip-live' : ''}`}>
                      {stop.current && <span className="chip-dot" aria-hidden="true" />}
                      {stop.current ? 'In Progress' : stop.period}
                    </span>
                  </div>
                </li>
              )
            })}
          </ol>

          <p className="about-label reveal">Along The Way</p>

          <div className="journey-badges reveal">
            {about.awards.map((a) => (
              <span className="badge-award" key={a}>
                <TrophyIcon /> {a}
              </span>
            ))}
            {about.languages.map((l) => (
              <span className="badge-lang" key={l}>
                <GlobeIcon /> {l}
              </span>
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
