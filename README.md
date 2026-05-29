# Veltrix Services LLC — Premium Kitchen Store

**🌐 Live Site:** [https://iabrarahmed.github.io/veltrix-kitchen-store/](https://iabrarahmed.github.io/veltrix-kitchen-store/)

A fully immersive 3D ecommerce website for premium kitchen products sourced directly from China. Built with React, Three.js, GSAP, and TailwindCSS.

---

## Features

- **3D Hero Section** — Animated distorted sphere with orbiting torus rings and floating cubes, powered by React Three Fiber
- **Scroll-driven Animations** — GSAP ScrollTrigger with Lenis smooth scroll
- **Pinned Feature Section** — Cards reveal as you scroll through
- **Color/Collection Switcher** — Morphs the 3D model material live (Carbon Steel, Cast Iron, Stainless, Ceramic)
- **Parallax Showcase** — Depth-layered product detail cards with floating 3D orbs
- **Cookware Product Grid** — 6 products with Add to Cart, ratings, badges, and factory origin tags
- **Add to Cart Section** — Flies in on scroll with qty picker, dynamic pricing, and cart state
- **Dark Theme + Glassmorphism** — Backdrop blur glass cards throughout
- **Fully Responsive** — Works on all screen sizes

---

## Products

| Product | Material | Origin | Price |
|---|---|---|---|
| Carbon Steel Wok 14" | Carbon Steel | Guangdong, China | $89 |
| Cast Iron Dutch Oven 5.5Qt | Cast Iron | Shandong, China | $129 |
| Pro Chef Knife Set 8pc | Stainless Steel | Yangjiang, China | $149 |
| Ceramic Non-stick Pan 10" | Ceramic Coat | Zhejiang, China | $69 |
| Bamboo Steamer Set 3-tier | Bamboo | Fujian, China | $39 |
| Stainless Stock Pot 12Qt | Stainless Steel | Guangdong, China | $109 |

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev) | UI framework |
| [Vite](https://vitejs.dev) | Build tool |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | 3D rendering |
| [Drei](https://github.com/pmndrs/drei) | R3F helpers (Float, Sphere, MeshDistortMaterial, etc.) |
| [Three.js](https://threejs.org) | WebGL engine |
| [GSAP + ScrollTrigger](https://gsap.com) | Scroll animations |
| [Lenis](https://lenis.darkroom.engineering) | Smooth scroll |
| [TailwindCSS](https://tailwindcss.com) | Utility-first styling |

---

## Getting Started

### Prerequisites
- Node.js 18+ (install via [nvm](https://github.com/nvm-sh/nvm))

### Install & Run

```bash
# Clone the repo
git clone https://github.com/iabrarahmed/veltrix-kitchen-store.git
cd veltrix-kitchen-store

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## Deploy to GitHub Pages

```bash
npm run build
git checkout gh-pages
cp -r dist/. . && touch .nojekyll
git add -A && git commit -m "Deploy"
git push origin gh-pages
git checkout main
```

---

## Company

**Veltrix Services LLC**  
Premium kitchenware sourced directly from China's finest factories. Bringing restaurant-grade cooking to every home.
