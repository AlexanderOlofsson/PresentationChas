const groups = [
  {
    title: 'Språk & ramverk',
    items: ['JavaScript', 'TypeScript', 'React', 'Vue', 'React Native', 'Node.js', 'Low-code'],
  },
  {
    title: 'UI-ramverk',
    items: ['Tailwind CSS', 'Bootstrap', 'HTML', 'CSS', 'Material UI'],
  },
  {
    title: 'Databaser & backend',
    items: ['Firebase', 'NoSQL', 'MySQL', 'REST API', 'GraphQL', 'Express.js', 'PostgreSQL'],
  },
  {
    title: 'Design & verktyg',
    items: ['Figma', 'Adobe Creative Suite', 'Git, GitHub & GitHub Pages', 'Vite'],
  },
  {
    title: 'Hosting & deployment',
    items: ['Docker', 'Utvecklings- & produktionsmiljö'],
  },
  {
    title: 'Testning & kvalitetssäkring',
    items: ['Cypress', 'Cucumber', 'E2E- & BDD-testning'],
  },
]

export default function Skills() {
  return (
    <div className="skills-rows">
      {groups.map((g) => (
        <div className="skills-row" key={g.title}>
          <div className="skills-cat">{g.title}</div>
          <div className="skills-chips">
            {g.items.map((label, i) => (
              <div className="skill-chip" key={label} style={{ '--i': i }}>
                <span className="chip-dot" aria-hidden="true" />
                <span className="chip-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
