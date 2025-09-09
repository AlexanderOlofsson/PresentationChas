import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

export default function StickyTimeline({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const [dotTops, setDotTops] = useState({})   // id -> px top (centrum) inne i timeline
  const [docTops, setDocTops] = useState([])   // absoluta toppar för sektioner
  const ids = useMemo(() => sections.map(s => s.id), [sections])
  const tlRef = useRef(null)
  const [, forceRerender] = useState(0)        // trigga render vid scroll

  // Reveal (endast för fade-in)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible') }),
      { rootMargin: '-40% 0px -5% 0px', threshold: 0.01 }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [ids])

  // Hjälpare
  const getDocTop = (el) => el.getBoundingClientRect().top + window.scrollY

  const computeDocTops = () => {
    const arr = ids.map(id => {
      const el = document.getElementById(id)
      return el ? getDocTop(el) : 0
    })
    setDocTops(arr)
    return arr
  }

  // Mappa sektionerna till timeline-höjden
  const layoutDots = (docArr) => {
    const tl = tlRef.current
    if (!tl || !docArr.length) return
    const cs = getComputedStyle(tl)
    const pad = parseFloat(cs.getPropertyValue('--timeline-pad')) || 14
    const usable = Math.max(1, tl.clientHeight - pad * 2)
    const first = docArr[0]
    const last  = docArr[docArr.length - 1]
    const total = Math.max(1, last - first)
    const next = {}
    docArr.forEach((y, i) => {
      const ratio = (y - first) / total
      next[ids[i]] = pad + ratio * usable
    })
    setDotTops(next)
  }

  useLayoutEffect(() => {
    const arr = computeDocTops()
    layoutDots(arr)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids])

  useEffect(() => {
    const onResize = () => { const arr = computeDocTops(); layoutDots(arr) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [ids])

  // Aktiv dot + progress
// Progress: fyll efter viewportens nederkant och tvinga 100% vid botten
// Progress: använd viewportens TOP som ankare; tvinga 100% när vi är vid botten
let progressPct = 0
if (docTops.length >= 2) {
  const first = docTops[0]
  const last  = docTops[docTops.length - 1]
  const total = Math.max(1, last - first)

  const docH = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  )
  const viewportBottom = window.scrollY + window.innerHeight
  const nearBottom = (docH - viewportBottom) <= 2 // liten tolerans (px)

  // Ankare: viewportens TOP (=> 0% tills du passerar första sektionen)
  let anchor = Math.min(window.scrollY, last)
  if (nearBottom) anchor = last // "snap" till 100% vid absolut botten

  progressPct = ((anchor - first) / total) * 100
  progressPct = Math.max(0, Math.min(100, progressPct))
}



  // Re-render vid scroll
  useEffect(() => {
    const onScroll = () => forceRerender(v => v + 1)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="timeline" ref={tlRef}>
      <div className="line">
        <div className="line-progress" style={{ height: `${progressPct}%` }} />
      </div>

      <ul className="dots">
        {sections.map(s => {
          const isActive = s.id === activeId
          const top = dotTops[s.id] ?? 0
          return (
            <li
              key={s.id}
              className={`dot ${isActive ? 'active' : ''}`}
              style={{ top }}
              onClick={() => scrollTo(s.id)}
              aria-current={isActive ? 'true' : 'false'}
            >
              <span className="dot-ring" />
              <span className="dot-core" />
              <span className="dot-label">{s.icon || '•'} {s.title}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
