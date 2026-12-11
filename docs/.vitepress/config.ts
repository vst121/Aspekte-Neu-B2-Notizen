import { defineConfig } from 'vitepress'

const kapitelListe = [
  { nr: '01', title: 'Kapitel 1: Heimat ist ...' },
  { nr: '02', title: 'Kapitel 2: Sprich mit mir!' },
  { nr: '03', title: 'Kapitel 3: Arbeit ist das halbe Leben?' },
  { nr: '04', title: 'Kapitel 4: Zusammen leben' },
  { nr: '05', title: 'Kapitel 5: Wer Wissen schafft, macht Wissenschaft' },
  { nr: '06', title: 'Kapitel 6: Fit für ...' },
  { nr: '07', title: 'Kapitel 7: Kulturwelten' },
  { nr: '08', title: 'Kapitel 8: Das macht(e) Geschichte' },
  { nr: '09', title: 'Kapitel 9: Mit viel Gefühl ...' },
  { nr: '10', title: 'Kapitel 10: Ein Blick in die Zukunft' }
]

const sidebar = kapitelListe.map((k, index) => ({
  text: k.title,
  collapsed: index !== 0,
  items: [
    { text: '01 Überblick', link: `/kapitel-${k.nr}/01-überblick` },
    { text: '02 Wortschatz', link: `/kapitel-${k.nr}/02-wortschatz` },
    { text: '03 Grammatik', link: `/kapitel-${k.nr}/03-grammatik` },
    { text: '04 Redemittel & Kommunikation', link: `/kapitel-${k.nr}/04-redemittel-und-kommunikation` },
    { text: '05 Prüfungstraining', link: `/kapitel-${k.nr}/05-prüfung-training` }
  ]
}))

export default defineConfig({
  base: '/Aspekte-Neu-B2-Notizen/',
  title: 'Aspekte neu B2',
  description: 'Lernrepository & Prüfungstraining',
  themeConfig: {
    nav: [
      { text: 'Start', link: '/' },
      { text: 'Kapitel 1', link: '/kapitel-01/01-überblick' }
    ],
    sidebar,
    search: {
      provider: 'local'
    }
  }
})