const endYear = (s) => {
  const m = (s || '').match(/\d{4}/g)
  if (!m) return 0
  return Math.max(...m.map(Number))
}

const educationRaw = [
  {
    year: '2023-2025',
    title: 'JavaScript-utvecklare (examen)',
    desc: 'Byggde flera projekt (React/TS, Firebase, design-systemgenerator med AI).',
    icon: '🎓',
  },
  {
    year: '2021-2023',
    title: 'Digital Content Designer (UX/UI) (examen)',
    desc: 'Designprocess, prototypning och UI-principer – från brief till leverans.',
    icon: '🎓',
  },
]

const education = [...educationRaw].sort((a, b) => endYear(b.year) - endYear(a.year))

export default function EducationTimeline() {
  return (
    <div className="cv-timeline">
      {education.map((it, idx) => (
        <article key={idx} className="cv-item">
          <div className="cv-year">{it.year}</div>
          <div className="cv-node">
            <div className="cv-icon">{it.icon}</div>
            <div className="cv-line" />
          </div>
          <div className="cv-content">
            <h4>{it.title}</h4>
            <p>{it.desc}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
