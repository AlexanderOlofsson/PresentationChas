// Hjälpare: hämta sista (största) året ur "YYYY", "YYYY–YYYY" eller "YYYY-YYYY"
const endYear = (s) => {
  const m = (s || '').match(/\d{4}/g)
  if (!m) return 0
  return Math.max(...m.map(Number))
}

const experiencesRaw = [
  {
    year: '2025-Nu',
    title: 'Frilans / sidoprojekt',
desc: 'Från idé till färdig leverans: PT-hemsida, AI-drivna applikationer och portfolioprojekt.',
    icon: '💼',
  },
{
  year: '2025-2025',
  title: 'LIA | TimeToTell | Frontend Development',
  desc: 'Påbörjade utvecklingen av en ny webbplats i React med fokus på struktur, komponenter och modern UI/UX.',
  icon: '🎓',
},
{
  year: '2024-2024',
  title: 'LIA | Bright Skills | Low-Code Application Developer',
  desc: 'Utvecklade interna applikationer i low-code-plattformar. Jobbade efter krav, UX och funktionalitet.',
  icon: '🎓',
},
{
  year: '2023-2023',
  title: 'LIA | Ollie KR | Art Director',
  desc: 'Genomförde en fyra månader lång LIA i Sydkorea. Arbetade med visuella koncept, grafisk profil och kampanjmaterial samt bidrog med kreativa idéer och designlösningar.',
  icon: '🎓',
},

{
  year: '2022-2022',
  title: 'LIA | Biz Studio | Content Creator',
  desc: 'Producerade digitalt innehåll, copy och grafik för sociala medier och kampanjer. Fokus på varumärke och tonalitet.',
  icon: '🎓',
},

  {
    year: '2022–2023',
    title: 'Biz Studio | UX/UI Designer & Content Creator',
    desc: 'Tog fram användarflöden i Figma, skapade visuellt innehåll och finslipade UI-komponenter med mikrointeraktioner som ökade tydlighet och engagemang.',
    icon: '🧩',
  },
]

const experiences = [...experiencesRaw].sort((a, b) => endYear(b.year) - endYear(a.year))

export default function ExperienceTimeline() {
  return (
    <div className="cv-timeline">
      {experiences.map((it, idx) => (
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
