# Aspekte neu B2 - Lernrepository

Eine deutschsprachige Lern- und Prüfungsvorbereitungsseite für `Aspekte neu B2`. Die Inhalte sind nach zehn Kapiteln und jeweils fünf Lernbereichen strukturiert:

- Überblick
- Wortschatz
- Grammatik
- Redemittel und Kommunikation
- Prüfungstraining

Die Website wird mit VitePress erstellt und kann auch lokal oder über GitHub Pages veröffentlicht werden.

## Online-Aufruf

Die veröffentlichte Version ist unter folgender Adresse verfügbar:

https://vst121.github.io/Aspekte-Neu-B2-Notizen/

## Inhaltliche Struktur

Jedes Kapitel befindet sich in `docs/kapitel-XX/` und enthält die folgenden Seiten:

| Datei | Inhalt |
| --- | --- |
| `01-überblick.md` | Lernziele, Themenfelder und Lernpfad |
| `02-wortschatz.md` | Wortschatz, Kollokationen und Nomen-Verb-Verbindungen |
| `03-grammatik.md` | Grammatikthemen mit Beispielen und Übungen |
| `04-redemittel-und-kommunikation.md` | Formulierungen für Argumentation und Gespräche |
| `05-prüfung-training.md` | Übungen und Strategien für B2-Prüfungssituationen |

Die Navigation und die Seiten der Startseite werden in [`docs/.vitepress/config.ts`](docs/.vitepress/config.ts) beziehungsweise [`docs/index.md`](docs/index.md) gepflegt.

## Voraussetzungen

- Node.js 24 oder neuer
- pnpm 10 oder neuer

## Installation

```powershell
git clone https://github.com/vst121/Aspekte-Neu-B2-Notizen.git
cd Aspekte-Neu-B2-Notizen
pnpm install --frozen-lockfile
```

## Lokale Entwicklung

```powershell
pnpm docs:dev
```

VitePress startet einen lokalen Entwicklungsserver und aktualisiert die Seite nach Änderungen in `docs/` automatisch.

## Produktion erzeugen

```powershell
pnpm docs:build
```

Die statische Ausgabe wird in `docs/.vitepress/dist/` erstellt.

Zur Vorschau des Produktionsbuilds:

```powershell
pnpm docs:preview
```

## Projektstruktur

```text
.
├── docs/
│   ├── .vitepress/
│   │   └── config.ts
│   ├── index.md
│   └── kapitel-01/ bis kapitel-10/
├── package.json
└── pnpm-lock.yaml
```

## Veröffentlichung

Der Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) baut die Website bei einem Push auf den Branch `main` und veröffentlicht sie über GitHub Pages.
