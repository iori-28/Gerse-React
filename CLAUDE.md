# Gerse-React: GameVerse Storefront

## What this is
Internship test for **Funtasya World (PT Digital Leap Technologies)**, role **Web Developer** (full-time).
- Applicant: **Rio Rasyha Syadzily**
- Portal: `academy.funtasyaworld.com/status` (Step 3: Tes Kemampuan)
- Deadline: **Thu 24 Dec 2026, 19.04 WIB** (target submit: **15.00 WIB**)
- Course material: **"React, Game Store UI · Part 1 & Part 2"** (`Master the Art of React js: Game Store Ecommerce Website`, DStudio Technology, `youtube.com/watch?v=JKuofETX0GM`)
- Submission: **live Vercel (or Netlify) URL** + public GitHub repo (`iori-28/Gerse-React`). Form can only be sent **once**, all links must work publicly without login/permission prompts.

All three repos form one cohesive product, **GameVerse**:

| Repo                        | Role                                | Submission                            |
| --------------------------- | ----------------------------------- | ------------------------------------- |
| Gerse-Laravel               | Admin back office (CRUD) + JSON API | Public GitHub repo                    |
| **Gerse-React (this repo)** | Customer storefront                 | Live Vercel URL + repo                |
| Gerse-Tailwind              | Marketing landing page              | Live Netlify URL + public GitHub repo |

Reviewers score two things: full parity with Part 1 & Part 2 features/UI, and overall craft ("semakin bagus karya, semakin besar peluang diterima").

## How to help Rio (ship mode + interview-ready)
- The deadline is tight: **write clean, working component code directly** instead of pausing for every line, so the storefront ships early and polished.
- After each section/feature, give a short recap (3–5 lines): **what changed, why it was built that way, and what to check in the browser** so Rio can explain every piece in Step 4 (**Wawancara**).
- Translate course patterns (CRA + Tailwind v3) into this modern stack (Vite 8 + React 19 + Tailwind v4) — never downgrade tools.
- Commands are for **Windows PowerShell/cmd** in `C:\laragon\www\gerse\gerse-react`.
- Quality bar: no AI slop (no gratuitous purple/pink neon gradients, no emojis for UI icons, no lorem ipsum), crisp SVG icons (`lucide-react`), family-friendly catalog, accessible controls, smooth micro-interactions, responsive at `375 / 768 / 1280 / 1440 px`.

## Stack (verified)
- **React 19**, **Vite 8** (`@vitejs/plugin-react`), **ESLint 10**
- **Tailwind CSS v4** via `@tailwindcss/vite` (`src/index.css` starts with `@import "tailwindcss";`)
- Packages to install: `react-router-dom`, `lucide-react`

## Commands
```powershell
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # test production build locally
npm run lint
```

## Translating Course Videos to This Stack
| Video (CRA / v3)                               | Here (Vite / v4)                                         |
| ---------------------------------------------- | -------------------------------------------------------- |
| `npm start` / port 3000 / `build/`             | `npm run dev` / port 5173 / `dist/`                      |
| `src/index.js`, `public/index.html`, `.js` JSX | `src/main.jsx`, root `index.html`, `.jsx`                |
| `process.env.REACT_APP_X`                      | `import.meta.env.VITE_X`                                 |
| `tailwind.config.js` / `@tailwind base; …`     | not needed / `@import "tailwindcss";`                    |
| `theme.extend.colors` / `fontFamily`           | `@theme { --color-...; --font-...; }` in `src/index.css` |
| `darkMode: 'class'`                            | `@custom-variant dark (&:where(.dark, .dark *));`        |
| `shadow-sm` / `shadow`                         | `shadow-xs` / `shadow-sm`                                |
| `rounded-sm` / `rounded`                       | `rounded-xs` / `rounded-sm`                              |
| `bg-opacity-50` / `outline-none`               | `bg-black/50` / `outline-hidden`                         |

## Brand & Visual Design (aligned to reference video + Gerse-Tailwind)
Match the **dark navy + cyan gaming storefront** aesthetic from the React Game Store UI course video (`PLAY` -> rebranded cleanly as **GameVerse**):
```css
@import "tailwindcss";

@theme {
  --color-canvas:  #0d1d2d;   /* deep navy app background */
  --color-surface: #132638;   /* sidebar, header, game cards */
  --color-raised:  #1b3247;   /* borders, hover surfaces, pills */
  --color-primary: #06b6d4;   /* cyan CTA, active menu, add-to-bag */
  --color-primary-hover: #0891b2;
  --color-promo:   #ea580c;   /* coral-orange discount badge */
  --color-ink:     #f8fafc;   /* primary text */
  --color-muted:   #94a3b8;   /* secondary text */
  --font-display:  "Oxanium", "Poppins", sans-serif;
  --font-sans:     "Poppins", system-ui, sans-serif;
}
```
*(Load `Oxanium` and `Poppins` via Google Fonts in `index.html`. Keep the exact color tokens identical in `gerse-tailwind`.)*

## UI Blueprint (faithful to course reference + polished extras)
1. **Persistent Left Sidebar (`SideMenu`)** — collapsible on desktop, slide-over drawer on mobile:
   - Brand mark: gamepad icon + **GameVerse**
   - Nav links: **Home**, **Categories**, **My Library**, **My Bag** (active cyan accent/outline)
   - Footer utility link: back to Landing Page (`Gerse-Tailwind`) once live
2. **Top Header (`Header`)**:
   - Left: sidebar toggle / mobile menu button
   - Right: Wishlist/Heart button (with live count badge), Bag button (with live count badge), User profile chip (avatar + name)
3. **Home Page**:
   - **Hero Carousel (`HeroSlider`)**: multi-slide featured games with overlapping side-card peek effect on desktop, left/right `<` `>` arrow buttons, keyboard arrow support, subtle scrim overlay for text legibility, bold game title, 2-line description, **`ORDER NOW`** cyan CTA button, and **Trailer toggle (`▶`)** modal button.
   - **`GAMES ON PROMOTION` Section**: uppercase heading + `View More Games →` link to Categories, 4-col desktop / 2-col tablet / 1-col mobile grid.
4. **Game Card Anatomy (`GameCard`)**:
   - Rounded cover artwork (`aspect-video`, `object-cover`, `loading="lazy"`, clean fallback if image fails)
   - Top-right circular **Heart toggle** (`My Library` / Wishlist)
   - Metadata row: left **Genre / Tier pill** (`Action`, `RPG`, etc. or `Entry`/`Median` + age rating tag like `7+`/`12+`), right **5-star rating**
   - Bold uppercase game title (links to `/games/:slug`)
   - Price row: coral-orange **Discount badge** (e.g. `30%`, `50%`), **strikethrough original price**, **final IDR price** (or `"Free"`)
   - Bottom-right cyan rounded corner **Add to Bag** button (shows subtle added feedback)
5. **Categories Page (`/categories`)**:
   - Search input, Genre filter pills, Quick toggles (`On Promotion`, `Free`, `Featured`), Max Age filter (`All`, `3+`, `7+`, `12+`, `16+`), Sort selector (`Featured`, `Biggest Discount`, `Highest Rated`, `Price: Low–High`), active result count, and clean empty state with "Reset filters".
6. **My Library Page (`/library`)**:
   - Saved/wishlisted games + demo "Owned" games after mock checkout, persisted in `localStorage`. Quick "Move to Bag" and "Remove" actions + friendly empty state.
7. **My Bag Page (`/bag`)**:
   - Item table/cards, `-` / `+` quantity controls, remove item, order summary (Subtotal, Promo Savings, Total IDR), and a **Demo Checkout** modal that moves items into Owned in `My Library` and clears the bag (clearly labeled as a simulated checkout).
8. **Game Detail Page (`/games/:slug`)**:
   - Wide banner art, full metadata (genre, age rating, rating stars, discount breakdown), trailer preview modal, description, Add to Bag + Save to Library buttons, and related games in the same genre.
9. **NotFound (`*`)**: clean branded 404 screen with link back to Home.

## Structure
```
src/
  components/  SideMenu, Header, HeroSlider, GameCard, GameGrid, TrailerModal, EmptyState, SkeletonCard
  pages/       Home, Categories, Library, Bag, GameDetail, NotFound
  context/     StoreContext.jsx   (bag, wishlist, owned games -> localStorage)
  data/        games.js           (20 family-friendly GameVerse games, local fallback)
  lib/         format.js          (formatPrice, getDiscountedPrice), api.js (API-first + fallback)
public/
  images/games/  (local optimized .webp/.jpg covers — NEVER rely on fragile hotlinked URLs)
```

## Shared Game Data Contract (matches `gerse-laravel` `GameResource`)
```js
{
  id: 1,
  title: "Skyward Kart",
  slug: "skyward-kart",
  genre: "Racing",
  age_rating: 3,
  age_rating_label: "3+",
  price: 150000,
  price_label: "Rp 150.000",
  discount_percent: 30,
  final_price: 105000,
  final_price_label: "Rp 105.000",
  rating: 4.7,
  cover_image_url: "/images/games/skyward-kart.webp",
  trailer_url: null,
  description: "...",
  is_featured: true
}
```
- **API-first with silent fallback** (`src/lib/api.js`): if `VITE_API_URL` is configured, fetch `/api/games` with a 3s timeout; on failure or missing env var, return `src/data/games.js` seamlessly so Vercel always loads fast with real data.
- Price helper: `new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)` (or `"Free"` when `0`).

## Conventions
- Function components and hooks only. One component per file, PascalCase `.jsx`.
- Tailwind utilities only; avoid custom CSS except `@theme`, smooth slider animations, or scrollbar polish.
- Never store derived arrays in state — derive filtered/sorted lists with `useMemo` from `games` + filters.
- Stable `key={game.id}` on lists (never array index).
- Accessibility: semantic `<button>` / `<nav>` / `<main>`, `aria-label` on icon-only buttons, visible focus rings, `Escape` closes modals/drawers, honor `prefers-reduced-motion`.
- **UI copy in English**, consistent with the other repos. Keep all games **family-friendly** (no lorem ipsum).

## Git & Safety
- Small commits in Rio's prefix style: `gerseR: <what changed>`.
- Run `git status` before every commit. NEVER commit `node_modules/`, `dist/`, or `.env`.

## Roadmap
**Done**
- [x] Vite 8 + React 19 + Tailwind v4 scaffold, clean push to `iori-28/Gerse-React`

**Core (match Part 1 & Part 2 UI & features)**
- [ ] Install `react-router-dom` and `lucide-react`, load Google Fonts + `@theme` tokens
- [ ] Shared data (`games.js` + `api.js` + `format.js`) & curated local cover images
- [ ] App shell: `SideMenu` (responsive drawer) + `Header` (live counters) + `StoreContext` (`localStorage`)
- [ ] `Home`: perspective `HeroSlider` + `TrailerModal` + `GAMES ON PROMOTION` 4-col grid
- [ ] `Categories`: live search, genre/age/promo filters, sort, empty state
- [ ] `Library` (wishlist + owned), `Bag` (quantity, savings summary, demo checkout modal)
- [ ] `GameDetail` (`/games/:slug`) + `NotFound` (`*`)
- [ ] Loading skeletons, hover/transition polish, responsive verification (`375 / 768 / 1280 / 1440 px`)

**Stretch**
- [ ] Connect `VITE_API_URL` to deployed Laravel API (if live by Thu morning)
- [ ] Cross-link to live `Gerse-Tailwind` landing page

## Deploy (Vercel)
1. Import `iori-28/Gerse-React` → preset **Vite** → Deploy early and redeploy on pushes to `main`.
2. Add `vercel.json` in project root so hard-refreshing `/games/:slug` or `/categories` never 404s:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```
3. Optional: add `VITE_API_URL` in Vercel → Settings → Environment Variables, then redeploy.
4. Test the live URL in **incognito** and on a **phone** (including hard-refreshing an inner route).

## Before submitting
- `npm run build` and `npm run lint` pass with zero errors.
- No broken images, no console errors, no dead links, no lorem ipsum.
- README includes: live Vercel link at the top, desktop + mobile screenshots, tech stack, "Modernized from the course" (Vite 8, React 19, Tailwind v4), "Beyond the tutorial" list, local run instructions.
- Live link works publicly without login, tested before the single-chance submission.
