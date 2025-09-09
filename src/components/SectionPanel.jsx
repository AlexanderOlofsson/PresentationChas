export default function SectionPanel({ id, title, emoji, children }) {
  return (
    <section id={id} className="section reveal">
      <header className="section-header">
        <div className="section-index-dot" />
        <h2><span className="emoji">{emoji}</span> {title}</h2>
      </header>
      <div className="section-body">
        {children}
      </div>
    </section>
  )
}
