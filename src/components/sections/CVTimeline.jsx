const items = [
    {
    year: '2025',
    title: 'Frilans / sidoprojekt',
    desc: 'Sajt för PT, spelprojekt, portfoliobyggande. Fokus på UX + mjuka animationer.',
    icon: '💼',
  },
  {
    year: '2023-2025',
    title: 'JavaScript-utvecklare (examen)',
    desc: 'Byggde flera projekt (React/TS, Firebase, design-systemgenerator med AI).',
    icon: '🎓',
  },
  {
    year: '2022–2023',
    title: 'UX/UI Designer & Content Creator',
    desc: 'Tog fram användarflöden i Figma, skapade visuellt innehåll och finslipade UI-komponenter med mikrointeraktioner som ökade tydlighet och engagemang.',
    icon: '🧩',
  },
  {
    year: '2021-2023',
    title: 'Digital Content Designer (UX/UI) (examen)',
    desc: 'Byggde flera projekt (React/TS, Firebase, design-systemgenerator med AI).',
    icon: '🎓',
  },
]

export default function CVTimeline() {
  return (
    <div className="cv-timeline">
      {items.map((it, idx) => (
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
