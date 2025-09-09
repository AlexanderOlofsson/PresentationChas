const companies = [
  { name: 'Volvo', city: 'Göteborg', url: 'https://www.volvocars.com' },
  { name: 'Nexer',     city: 'Göteborg', url: 'https://www.nexergroup.com' },
  { name: 'HiQ',       city: 'Göteborg', url: 'https://hiq.se' },
  { name: 'Västra Götalandsregionen', city: 'Göteborg', url: 'https://www.vgregion.se/' }
]

export default function WhySection() {
  return (
<div className="why">

  <p>
    Jag läser <strong>Java</strong> för att komplettera min bakgrund som
    <strong> JavaScript-utvecklare</strong> och <strong>Digital Content Designer (UX/UI)</strong>.
    Målet är att bli en <strong>komplett fullstack-utvecklare</strong> som kombinerar
    genomtänkt frontend med robust backend i <strong>Java</strong> – <strong>REST-API:er</strong>,
    databaser och skalbara lösningar.
  </p>

  <p className="muted">
    Jag vill ta idéer från skiss till drift med välstrukturerad kod och fokus på
    prestanda, säkerhet och tydlig användarupplevelse.
  </p>



      <h3>Företag i min region</h3>
      <div className="table-wrap">
        <table className="nice-table">
          <thead>
            <tr><th>Företag</th><th>Stad</th><th>Länk</th></tr>
          </thead>
          <tbody>
            {companies.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.city}</td>
                <td><a href={c.url} target="_blank" rel="noreferrer">Besök</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


    </div>
  )
}
