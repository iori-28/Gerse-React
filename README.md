# GameVerse Storefront

**Live link:** https://gameverse-react-alpha.vercel.app/

A responsive game store built with React 19, Vite 8 and Tailwind CSS v4. Visitors can browse 20 family-friendly games, filter them by genre, price and age, save favourites, fill a bag and go through a simulated checkout. No account is needed and no payment is ever taken.

GameVerse has three parts:

| Repo | Role |
| --- | --- |
| [Gerse-Laravel](https://github.com/iori-28/Gerse-Laravel) | Admin back office and JSON API |
| **Gerse-React** (this one) | Customer storefront |
| [Gerse-Tailwind](https://github.com/iori-28/Gerse-Tailwind) | Marketing landing page, live at https://gameverse-tailwind.netlify.app/ |

![Home page on desktop](docs/home-desktop.png)

| Categories | Bag |
| --- | --- |
| ![Categories page with filters](docs/categories-desktop.png) | ![Bag with order summary](docs/bag-desktop.png) |

<p>
  <img src="docs/home-mobile.png" alt="Home page on a phone" width="240">
  <img src="docs/categories-mobile.png" alt="Categories page on a phone" width="240">
  <img src="docs/detail-mobile.png" alt="Game page on a phone" width="240">
</p>

## Run it locally

```powershell
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
npm test          # prices, API checks, filters, saved data
```

Both settings are optional. Copy `.env.example` to `.env` to use them, and restart Vite after a change.

| Variable | Meaning when set | When empty |
| --- | --- | --- |
| `VITE_API_URL` | Origin of the Laravel API, without `/api` | The local catalog is used |
| `VITE_LANDING_URL` | Address of the landing page | The side menu link is hidden |

## Tech stack

React 19, React Router 7, Vite 8, Tailwind CSS v4 and lucide-react icons. The tests use the runner that ships with Node, so there is no test framework to install.

## How it works

- **API first, local data second.** `src/lib/api.js` asks Laravel for the catalog with a 3 second limit and checks every record. If the API is missing, slow, broken or empty, the store shows the same 20 games from `src/data/games.js`.
- **One store.** `src/context/StoreContext.jsx` holds the bag, the saved games and the owned games. Only slugs and quantities go into `localStorage`, so a saved bag always shows the current price. Damaged or blocked storage gives an empty bag instead of a crash.
- **Owned games.** The simulated checkout moves games from the bag to My Library. An owned game cannot be bought again. Free games take the same route with a total of "Free".
- **Filters live in the URL.** `/categories?genre=Racing&on_sale=1` can be shared and survives a reload.

## Modernized from the course

The layout follows the course "React, Game Store UI, Part 1 and Part 2", rebuilt on current tools.

| Course | Here |
| --- | --- |
| Create React App | Vite 8 |
| Tailwind v3 with `tailwind.config.js` | Tailwind v4 with `@theme` tokens in `src/index.css` |
| `REACT_APP_*` variables | `VITE_*` variables |
| Hand-made modals | Native `<dialog>`, which handles focus and Escape |

## Beyond the tutorial

- Real JSON API with a local fallback
- Own pages for each game, with related games and a proper 404
- Search, genre, price and age filters with four sort orders
- Bag quantities, promo savings and a clearly labelled demo checkout
- Bag and library that survive a reload and stay in step between two tabs
- Original SVG cover art for all 20 games
- Keyboard support, focus handling, screen reader labels and reduced motion
- Loading skeletons, empty states and a fallback cover for broken images

## Notes

The games are fictional, so no trailers exist yet. The trailer window says so, and plays a YouTube video once the API provides one.
