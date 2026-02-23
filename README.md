# eCommerce Themes — Vite + React

Three fully responsive eCommerce themes converted into modular React components, powered by **Vite** for lightning-fast development.

---

## ⚡ Why Vite?

| Feature | Create React App | Vite |
|---|---|---|
| Dev server start | ~10–30s | **< 300ms** |
| Hot Module Reload | Slow (full bundle) | **Instant (ESM-native)** |
| Build tool | Webpack | **Rollup (optimized)** |
| Config file | `react-scripts` (hidden) | **`vite.config.js` (transparent)** |
| Modern JS | Limited | **Full ESNext support** |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens at http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🔍 Lint

```bash
# Check for lint errors
npm run lint

# Auto-fix fixable errors
npm run lint:fix
```

---

## 📁 Project Structure

```
ecommerce-themes-vite/
├── index.html                  ← Vite's entry HTML (at root, not /public)
├── vite.config.js              ← Vite configuration
├── .eslintrc.json              ← ESLint rules (Vite + React + react-refresh)
├── .eslintignore
├── .gitignore
├── package.json
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.jsx                ← Vite entry point (replaces CRA's index.js)
    ├── App.jsx                 ← Root component + React Router
    ├── App.css                 ← Theme selector styles
    ├── index.css               ← Global CSS reset
    │
    └── themes/
        ├── ekomart/            ← 🥦 Grocery Store (green theme)
        │   ├── components/
        │   │   ├── TopBar.jsx/.css
        │   │   ├── Header.jsx/.css
        │   │   ├── HeroBanner.jsx/.css
        │   │   ├── FeaturedCategories.jsx/.css
        │   │   ├── ProductCard.jsx/.css
        │   │   ├── ProductSection.jsx/.css
        │   │   ├── BlogSection.jsx/.css
        │   │   └── Footer.jsx/.css
        │   └── pages/
        │       └── EkomartHome.jsx
        │
        ├── marketpro/          ← 🏪 Multivendor Marketplace (orange theme)
        │   ├── components/
        │   │   ├── Header.jsx/.css
        │   │   ├── HeroBanner.jsx/.css
        │   │   ├── ProductGrid.jsx/.css
        │   │   ├── VendorSection.jsx/.css
        │   │   └── Footer.jsx/.css
        │   └── pages/
        │       ├── MarketProHome.jsx
        │       └── MarketProHome.css
        │
        └── electro/            ← ⚡ Electronics Store (dark blue theme)
            ├── components/
            │   ├── Header.jsx/.css
            │   ├── HeroBanner.jsx/.css
            │   ├── ProductSection.jsx/.css
            │   └── Footer.jsx/.css
            └── pages/
                ├── ElectroHome.jsx
                └── ElectroHome.css
```

---

## 🎨 Themes & Routes

| Route | Theme | Colors |
|---|---|---|
| `/` | Theme Selector | Dark slate |
| `/ekomart` | 🥦 Grocery Store | Green `#2db224` |
| `/marketpro` | 🏪 Multivendor Marketplace | Orange `#f97316` |
| `/electro` | ⚡ Electronics Store | Blue `#2563eb` + Dark |

---

## 🛠 Tech Stack

- **Vite 5** — Dev server + bundler
- **React 18** — UI library
- **React Router v6** — Client-side routing
- **@vitejs/plugin-react** — React Fast Refresh (HMR)
- **ESLint 8** — Linting with `react-refresh` plugin
- **CSS (per-component files)** — Scoped styles, no CSS-in-JS overhead

---

## 🔧 Vite Key Differences from CRA

1. **Entry point** is `index.html` at the **project root** (not `/public/index.html`)
2. **`src/main.jsx`** replaces `src/index.js`
3. **All React files use `.jsx`** extension (Vite requires explicit extension for JSX)
4. **`npm run dev`** replaces `npm start`
5. **`dist/`** is the build output folder (not `build/`)
6. **Path alias `@`** is configured → `import Foo from '@/themes/ekomart/components/Header'`
