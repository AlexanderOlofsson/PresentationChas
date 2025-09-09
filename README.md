# Chas Portfolio (React + Vite)

Super-smooth, responsiv portfolio med sticky tidslinje, mjuka reveals, bakgrundsgrid och grain-textur.

## Kom igång

```bash
npm install
npm run dev
```

Öppna sedan http://localhost:5173

## Struktur

- `src/App.jsx` – layout, hero och sektioner
- `src/components/StickyTimeline.jsx` – sticky vänster-tidslinje
- `src/components/SectionPanel.jsx` – wrapper för sektioner
- `src/components/sections/*` – Om mig, CV, Varför denna utbildning
- `src/styles.css` – tema, animationer och responsivitet
- `public/profile.jpeg` – platsbild (byt till din)
- `public/noise.png` – texturbild för grain (valfri)

## Tips

- Byt ut texter och företag i `WhySection.jsx`
- Lägg in riktig profilbild i `public/profile.jpeg`
- Tweaka variablerna i `:root` (t.ex. `--bg`, `--text`)
