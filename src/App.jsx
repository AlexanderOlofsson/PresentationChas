import { useMemo } from 'react'
import StickyTimeline from './components/StickyTimeline.jsx'
import SectionPanel from './components/SectionPanel.jsx'
import About from './components/sections/About.jsx'
import ExperienceTimeline from './components/sections/ExperienceTimeline.jsx'
import EducationTimeline from './components/sections/EducationTimeline.jsx'
import Skills from './components/sections/Skills.jsx'     // ⬅️ NY
import WhySection from './components/sections/WhySection.jsx'
import Hero from './components/Hero.jsx'

export default function App() {
  // Tidslinjen (lägg till "Teknisk kompetens")
  const sections = useMemo(() => ([
    { id: 'about',      title: 'Om mig',                  icon: '🧑‍💻' },
    { id: 'skills',     title: 'Teknisk kompetens',       icon: '🧰'   }, // ⬅️ NY
    { id: 'experience', title: 'Erfarenheter',            icon: '💼'   },
    { id: 'education',  title: 'Utbildning',              icon: '🎓'   },
    { id: 'why',        title: 'Varför denna utbildning', icon: '🎯'   },
  ]), [])

  return (
    <div className="page">
      <div className="bg-grid" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <div className="brand">▲ Alexanders Presentation</div>
        <nav className="topnav">
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`} className="topnav-link">{s.title}</a>
          ))}
        </nav>
      </header>

      <Hero />

      <div className="layout">
        <aside className="left">
          <StickyTimeline sections={sections} />
        </aside>

        <main className="right">
          <SectionPanel id="about" title="Om mig" emoji="🧑‍💻">
            <About />
          </SectionPanel>

          {/* ⬇️ NY sektion */}
          <SectionPanel id="skills" title="Teknisk kompetens" emoji="🧰">
            <Skills />
          </SectionPanel>

          <SectionPanel id="experience" title="Erfarenheter" emoji="💼">
            <ExperienceTimeline />
          </SectionPanel>

          <SectionPanel id="education" title="Utbildning" emoji="🎓">
            <EducationTimeline />
          </SectionPanel>

          <SectionPanel id="why" title="Varför denna utbildning?" emoji="🎯">
            <WhySection />
          </SectionPanel>

          <footer className="footer">
            <p>Byggd med ❤️, React och mjuka mikroanimationer. © {new Date().getFullYear()}</p>
          </footer>
        </main>
      </div>
    </div>
  )
}
