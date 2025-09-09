import { useEffect, useState } from 'react'

const greetings = [
  'Hej', 'Hello', 'Hola', 'Bonjour', 'Ciao', 'Hallo', 'Olá',
  '안녕',
  'こんにちは',
  'Привет', 'مرحبا', 'Γεια'
]

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % greetings.length), 1600)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero-standalone">
      <h1 className="hello-wrap">
        <span className="hello-rotator" key={i}>{greetings[i]}!</span>
        <span>&nbsp;Jag är <span className="accent">Alexander</span></span>
      </h1>
    </section>
  )
}
