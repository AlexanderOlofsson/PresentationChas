export default function About() {
  return (
    <div className="about-grid">
      <div>
        <h3>Hobbys</h3>
        <ul className="nice-list">
          <li>🎮 Datorspel & nörderi (MOBAs, Pokémon)</li>
          <li>🧪 Bygga små webb/mobil applikationer</li>
          <li>🎨 Kreativa projekt</li>
          <li>💞 Umgås med flickvän & vänner</li>
        </ul>

        <p className="muted">
  Jag är en ganska nördig typ som gillar allt från datorspel till att fylla pärmen med pokémonkort.
  Förutom det så umgås jag gärna med vänner – helst något klurigt som escape room.
        </p>

        {/* Kontakt */}
        <div className="contact">
          <a className="chip" href="https://www.linkedin.com/in/alexander-olofsson/" target="_blank" rel="noreferrer">
            {/* LinkedIn-ikon (inline SVG) */}
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8.5H4.5V23.5H.5zM8.5 8.5H12.3V10.3H12.36C12.88 9.3 14.16 8.24 16.06 8.24 20.02 8.24 20.7 10.84 20.7 14.26V23.5H16.7V15.3C16.7 13.5 16.66 11.2 14.28 11.2 11.86 11.2 11.5 13.17 11.5 15.16V23.5H7.5V8.5H8.5Z"/>
            </svg>
            LinkedIn
          </a>

          <a className="chip" href="mailto:alex.j.olofsson@gmail.com">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M2 4h20a2 2 0 0 1 2 2v1l-12 7L0 7V6a2 2 0 0 1 2-2zm22 6v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-8l12 7 12-7z"/>
            </svg>
            alex.j.olofsson@gmail.com
          </a>
        </div>
      </div>

      <figure className="about-figure">
        <img src="/profile.jpeg" alt="Alexander som tittar in i kameran" />
      </figure>
    </div>
  )
}
