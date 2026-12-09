import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { experience } from '../data/profile'

// Render `summary` with any entry.highlights phrases in red bold
function renderSummary(summary, highlights) {
  if (!highlights || highlights.length === 0) return summary
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(${highlights.map(escape).join('|')})`, 'g')
  return summary.split(re).map((part, i) =>
    highlights.includes(part) ? (
      <strong className="hl" key={i}>{part}</strong>
    ) : (
      part
    )
  )
}

// Lay a meandering road through the milestones. The serpentine crosses the
// center line exactly at each node — so every milestone sits ON the road —
// and wanders side to side between them: long descents get multiple bends,
// no two curves quite the same size, alternating like a real mountain road.
// Every node gets a vertical tangent, so consecutive curves join without
// kinks and the road only ever runs downhill (Y strictly increases along
// the path — the driver relies on it).
function buildRoadPath({ width, height, nodeYs, straight }) {
  const x = straight ? 9 : width / 2
  // Swing amplitude: keep the road clear of the cards, which start 92px
  // from the center line (8px half road + 76px swing stays inside).
  const sMax = straight ? 0 : Math.min(width * 0.075, 76)
  // Organic bend sizes — the road never repeats the same curve twice
  const AMPLITUDES = [1, 0.78, 0.92, 0.7]
  const r = (n) => Math.round(n * 10) / 10
  let d = `M ${r(x)} 0 L ${r(x)} ${r(nodeYs[0])}`
  let bend = 0
  for (let i = 0; i < nodeYs.length - 1; i++) {
    const y0 = nodeYs[i]
    const y1 = nodeYs[i + 1]
    const g = y1 - y0
    // A longer descent gets more bends — the road switchbacks down it,
    // but each bend keeps enough height to sweep instead of zigzag.
    const bends = Math.max(1, Math.min(Math.round(g / 190), Math.floor(g / 170)))
    const bendH = g / bends
    for (let b = 0; b < bends; b++) {
      const by0 = y0 + bendH * b
      const mid = by0 + bendH / 2
      const dd = bendH * 0.25
      const s =
        Math.min(sMax, bendH * 0.45) *
        AMPLITUDES[bend % AMPLITUDES.length] *
        (bend % 2 === 0 ? 1 : -1)
      d += ` C ${r(x)} ${r(by0 + dd)}, ${r(x + s)} ${r(mid - dd)}, ${r(x + s)} ${r(mid)}`
      d += ` C ${r(x + s)} ${r(mid + dd)}, ${r(x)} ${r(by0 + bendH - dd)}, ${r(x)} ${r(by0 + bendH)}`
      bend++
    }
  }
  return `${d} L ${r(x)} ${r(height)}`
}

export default function Experience() {
  const timelineRef = useRef(null)
  const asphaltRef = useRef(null)
  const clipRectRef = useRef(null)
  const carRef = useRef(null)
  const [road, setRoad] = useState(null)

  // Measure the milestones and lay the road through them. Re-runs on
  // resize and once webfonts settle (card heights shift with the typeface).
  useLayoutEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return
    let frame = null
    const measure = () => {
      frame = null
      const width = timeline.offsetWidth
      const height = timeline.offsetHeight
      if (width <= 0 || height <= 0) return
      const straight = window.matchMedia('(max-width: 767.98px)').matches
      // offsetTop/offsetHeight are layout values — immune to the reveal
      // transforms still animating the rows, unlike getBoundingClientRect.
      const nodeYs = Array.from(timeline.querySelectorAll('.tree-item'))
        .map((item) => {
          const node = item.querySelector('.tree-node')
          if (!node) return null
          return item.offsetTop + node.offsetTop + node.offsetHeight / 2
        })
        .filter((y) => y != null)
      if (nodeYs.length === 0) return
      const x = straight ? 9 : width / 2
      setRoad({
        d: buildRoadPath({ width, height, nodeYs, straight }),
        width,
        height,
        startX: x,
      })
    }
    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(measure)
    }
    schedule()
    const ro = new ResizeObserver(schedule)
    ro.observe(timeline)
    document.fonts?.ready?.then(schedule)
    return () => {
      ro.disconnect()
      if (frame != null) cancelAnimationFrame(frame)
    }
  }, [])

  // Drive: pave the road up to the reading line, bank the car through the
  // curves, and light each milestone the moment the car reaches its node.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timeline = timelineRef.current
    if (!timeline) return
    timeline.classList.add('tree-fx')

    let raf
    const update = () => {
      raf = null
      const path = asphaltRef.current
      if (!path) return
      const rect = timeline.getBoundingClientRect()
      const total = rect.height
      if (total <= 0) return
      const passed = Math.min(Math.max(window.innerHeight * 0.75 - rect.top, 0), total)

      if (clipRectRef.current) {
        clipRectRef.current.setAttribute('height', String(passed))
      }

      // The road only runs downhill, so binary-search the length where it
      // crosses the reading line, then aim the car along the local tangent.
      const L = path.getTotalLength()
      let lo = 0
      let hi = L
      while (hi - lo > 1) {
        const mid = (lo + hi) / 2
        if (path.getPointAtLength(mid).y <= passed) lo = mid
        else hi = mid
      }
      const p = path.getPointAtLength(lo)
      const pa = path.getPointAtLength(Math.max(lo - 2, 0))
      const pb = path.getPointAtLength(Math.min(lo + 2, L))
      const angle = (Math.atan2(pb.y - pa.y, pb.x - pa.x) * 180) / Math.PI
      carRef.current?.setAttribute(
        'transform',
        `translate(${p.x} ${p.y}) rotate(${angle - 90})`
      )

      // Illuminate each row when the car reaches its node
      const tipY = rect.top + passed
      timeline.querySelectorAll('.tree-item').forEach((item) => {
        const node = item.querySelector('.tree-node')
        if (!node) return
        const nodeRect = node.getBoundingClientRect()
        item.classList.toggle('lit', tipY >= nodeRect.top + nodeRect.height / 2)
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      timeline.classList.remove('tree-fx')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [road])

  // Reveal rows as they scroll into view. Self-contained (instead of
  // relying on the page-level observer) so it keeps working after
  // hot-reloads, without a full page refresh.
  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    timeline.querySelectorAll('.tree-item').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="experience" id="accomplishments">
      <div className="container">
        <div className="section-header reveal">
          <p>Career</p>
          <h2>Accomplishments</h2>
        </div>

        <div className="timeline" ref={timelineRef}>
          {road && (
            <svg
              className="road-svg"
              viewBox={`0 0 ${road.width} ${road.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="road-travel-clip">
                  <rect ref={clipRectRef} x="0" y="0" width={road.width} height="0" />
                </clipPath>
              </defs>
              {/* Road ahead — pale strip with faint, static lane markings */}
              <path className="road-ahead" d={road.d} />
              <path className="road-ahead-lane" d={road.d} />
              {/* Driven stretch — asphalt + flowing lane, clipped to progress */}
              <g clipPath="url(#road-travel-clip)">
                <path className="road-asphalt" d={road.d} ref={asphaltRef} />
                <path className="road-lane" d={road.d} />
              </g>
              {/* The vehicle — starts at the top of the road, banks every bend */}
              <g ref={carRef} className="road-car" transform={`translate(${road.startX} 0)`}>
                <rect className="road-car-body" x="-6" y="-12" width="12" height="24" rx="6" />
                <circle className="road-car-light" cx="-3" cy="8" r="1.6" />
                <circle className="road-car-light" cx="3" cy="8" r="1.6" />
              </g>
            </svg>
          )}
          {experience.map((job, i) => (
            <div
              className={`tree-item reveal ${i % 2 === 0 ? 'left fx-from-left' : 'right fx-from-right'}`}
              key={`${job.role}-${i}`}
            >
              <span className="tree-node" aria-hidden="true" />
              <span className="tree-date">{job.period}</span>
              <span className="tree-branch" aria-hidden="true" />
              <div className="tree-card">
                {job.image && (
                  <img className="tree-photo" src={job.image} alt={job.org} loading="lazy" />
                )}
                <h2>{job.role}</h2>
                <h4>{job.org}</h4>
                <p>{renderSummary(job.summary, job.highlights)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
