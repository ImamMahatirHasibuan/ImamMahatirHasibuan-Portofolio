# Imam Mahatir Hasibuan — Minecraft-Inspired Portfolio

A responsive, bilingual (**EN / ID**) developer portfolio built with **React**, **TypeScript**, and **Vite**, featuring a Minecraft-inspired editorial aesthetic with interactive physics, scroll-driven animations, and a centralized asset system.

## Key Features

- **Animated Minecraft Hero & Interactive Lanyard ID Card**: Full-bleed animated Minecraft hero backdrop paired with a draggable/swingable ID card powered by `@react-spring/web` and `@use-gesture/react` (with photo toggle between original & Minecraft avatar).
- **Scroll-Driven Zigzag Climbing Route**: A continuous Minecraft ladder spanning from a **START — Heaven Gate** at the top of the Hero section to a **FINISH — Hell Portal** at the bottom of Contact, with a scroll-synchronized climber character that follows every vertical climb, horizontal crossing, and turn.
- **Minecraft Nature Rain & Corner Decorations**: Independent GPU-composited falling raindrop and leaf/flower particle layers (auto-pausing when the tab is hidden and respecting `prefers-reduced-motion`), plus asymmetric Minecraft tree, leaf, and flower corner accents across containers.
- **Minecraft Skill Inventory**: Four categorized technology collection panels (**Programming Languages**, **Frameworks**, **Libraries & Tools**, **Web & Databases**) displayed as interactive inventory slots with official brand SVGs (Devicon & Simple Icons).
- **Compact 4-Column Galleries & Detail Modals**:
  - **Campus Activities**: Multi-photo carousel cards with Minecraft wildflower accents.
  - **Projects**: Filterable 4-column desktop grid with full descriptions, tech stacks, key features, GitHub links, and Live Demo links inside accessible React Portal modals.
  - **Certificates**: Pure 4-column certificate gallery with category filters and fullscreen lightbox modal previews.
- **Centralized Asset Registry**: Single source of truth in `src/config/assets.ts`, verified by `validate-assets.mjs` and previewable in dev mode at `/asset-preview`.

## Tech Stack

- **Framework & Language**: React 18, TypeScript 5, Vite 5
- **Physics & Gestures**: `@react-spring/web`, `@use-gesture/react`
- **Styling**: Custom modular CSS (`src/styles/portfolio.css`, `src/styles/asset-image.css`)
- **Icons & Assets**: Local SVG brand logos (Devicon & Simple Icons) + custom Minecraft PNG/GIF assets

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/ImamMahatirHasibuan/ImamMahatirHasibuan-Portofolio.git
cd ImamMahatirHasibuan-Portofolio
npm install
```

### Development Server

```bash
npm run dev
```

Open `http://localhost:5173/` in your browser. In development mode, the asset catalog preview is also available at `http://localhost:5173/asset-preview`.

### Typecheck, Asset Validation & Production Build

```bash
npm run assets:validate
npm run typecheck
npm run build
npm run preview
```

## Project Structure

```text
├── public/
│   └── assets/
│       ├── activities/      # Campus activity photos
│       ├── certificates/    # Certificate images
│       ├── hero/            # Hero GIF, section backdrops & rain assets
│       ├── icons/           # Social icons & tech/ brand SVGs
│       ├── lanyard/         # Interactive lanyard & ID card frame assets
│       ├── minecraft/       # Ladder sprites, climber, START/FINISH gates, leaves & flowers
│       ├── profile/         # Original & Minecraft profile photos
│       └── projects/        # Project thumbnails
├── src/
│   ├── components/          # Sections, modals, lanyard, climbing route & nature rain
│   ├── config/              # Centralized asset registry & dev validator
│   ├── context/             # EN / ID bilingual LanguageContext
│   ├── data/                # Portfolio profile, projects, skills, certificates & activities
│   ├── pages/               # PortfolioPage & dev-only AssetPreviewPage
│   ├── styles/              # Editorial Minecraft styling & responsive breakpoints
│   └── utils/               # Climbing route geometry, nature rain config & skill icons
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── setup-assets.mjs
└── validate-assets.mjs
```
