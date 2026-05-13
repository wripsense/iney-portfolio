# INEY — Denis Matlakh

Portfolio website of visual creator Denis Matlakh.  
Visual strategy · Short-form video · AI-production.

---

## Stack

- **Next.js 14** (App Router, static export)
- **React 18**
- **TypeScript**
- **Tailwind CSS** (utility layer only — all design is in `styles/globals.css`)
- **Custom CSS** — design tokens, animations, glass/chrome effects

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project structure

```
iney/
├── app/
│   ├── layout.tsx        # Root layout — metadata, fonts, providers
│   └── page.tsx          # Main page — assembles all sections
│
├── components/
│   ├── LangContext.tsx   # RU/EN language context
│   ├── Cursor.tsx        # Custom cursor (dot + lagging ring)
│   ├── BurgundyLine.tsx  # Fixed vertical line + scroll-activated nodes
│   ├── ScrollReveal.tsx  # IntersectionObserver for .rv elements
│   ├── Nav.tsx           # Fixed top navigation + language switcher
│   ├── Hero.tsx          # Art-game main menu hero section
│   ├── HeroPanel.tsx     # Status panel with cursor parallax
│   ├── Works.tsx         # Selected works (2 cases)
│   ├── Archive.tsx       # Archive / experiments grid
│   ├── Process.tsx       # Process steps with burgundy line
│   ├── Skills.tsx        # Skill bricks
│   ├── Contact.tsx       # Contact links
│   └── Modal.tsx         # Cinematic video modal
│
├── styles/
│   └── globals.css       # All design tokens, component styles, animations
│
├── public/
│   ├── videos/           # Place MP4 files here (see videos/README.md)
│   └── images/           # Static images, OG image, favicon
│
├── next.config.js        # Static export config (Cloudflare Pages ready)
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Adding videos

Place MP4 files in `public/videos/` and uncomment the `<video>` tags in the relevant components.  
See `public/videos/README.md` for full instructions per file.

| File | Component | Notes |
|------|-----------|-------|
| `horse-bg.mp4` | `Hero.tsx` | Very low opacity bg loop |
| `mark-reel-01.mp4` | `Works.tsx` | 9:16 vertical reel |
| `mark-reel-02.mp4` | `Works.tsx` | 9:16 vertical reel |
| `rage-commercial.mp4` | `Works.tsx` | 16:9 commercial |
| `experiment-01.mp4` | `Archive.tsx` | Archive card hover |

---

## Language switching

The site defaults to Russian. The RU/EN toggle in the nav uses React context (`LangContext`).  
All translatable strings are passed as `t('RU text', 'EN text')` inline in each component.

---

## Build & deploy

### Local build

```bash
npm run build
```

Outputs static files to `out/`.

### Cloudflare Pages

1. Connect your GitHub repo to Cloudflare Pages
2. Set build command: `npm run build`
3. Set output directory: `out`
4. No environment variables needed

### GitHub Pages

1. Push to GitHub
2. Use the `out/` folder via GitHub Actions or manually

---

## Customisation

| What | Where |
|------|-------|
| Design tokens (colors, fonts) | `styles/globals.css` — `:root` block |
| Contact links | `components/Contact.tsx` — `LINKS` array |
| Skills | `components/Skills.tsx` — `SKILLS` array |
| Process steps | `components/Process.tsx` — `STEPS` array |
| Works / cases | `components/Works.tsx` |
| Archive cards | `components/Archive.tsx` — `CARDS` array |
| Site metadata | `app/layout.tsx` |

---

## Design notes

- All CSS lives in `styles/globals.css` — Tailwind is present but used minimally
- Cursor is disabled automatically on touch devices
- Hero panel parallax stops when cursor leaves the hero section
- Burgundy line nodes activate as sections enter the viewport
- `output: 'export'` in `next.config.js` makes the build fully static — no server needed
