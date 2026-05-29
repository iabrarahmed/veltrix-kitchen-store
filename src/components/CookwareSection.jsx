import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    id: 1,
    name: 'Carbon Steel Wok 14"',
    category: 'Carbon Steel',
    origin: 'Guangdong, China',
    price: 89,
    original: 199,
    rating: 4.9,
    reviews: 1842,
    badge: 'Best Seller',
    badgeColor: 'bg-orange-500',
    tags: ['Hand-hammered', 'Pre-seasoned', 'Induction ready'],
    emoji: '🥘',
    gradient: 'from-orange-500/20 to-red-500/10',
    ring: 'ring-orange-500/30',
  },
  {
    id: 2,
    name: 'Cast Iron Dutch Oven 5.5Qt',
    category: 'Cast Iron',
    origin: 'Shandong, China',
    price: 129,
    original: 279,
    rating: 4.8,
    reviews: 963,
    badge: 'Top Rated',
    badgeColor: 'bg-red-500',
    tags: ['Enameled interior', 'Oven safe 500°F', 'Dishwasher safe'],
    emoji: '🫕',
    gradient: 'from-red-500/20 to-rose-500/10',
    ring: 'ring-red-500/30',
  },
  {
    id: 3,
    name: 'Pro Chef Knife Set 8pc',
    category: 'Stainless Steel',
    origin: 'Yangjiang, China',
    price: 149,
    original: 320,
    rating: 4.9,
    reviews: 2201,
    badge: 'New Arrival',
    badgeColor: 'bg-emerald-500',
    tags: ['German-style steel', 'Full tang', 'Pakkawood handle'],
    emoji: '🔪',
    gradient: 'from-emerald-500/20 to-teal-500/10',
    ring: 'ring-emerald-500/30',
  },
  {
    id: 4,
    name: 'Ceramic Non-stick Pan 10"',
    category: 'Ceramic Coat',
    origin: 'Zhejiang, China',
    price: 69,
    original: 159,
    rating: 4.7,
    reviews: 1377,
    badge: 'Factory Deal',
    badgeColor: 'bg-amber-500',
    tags: ['PFAS-free coating', 'Even heat', 'Soft-grip handle'],
    emoji: '🍳',
    gradient: 'from-amber-500/20 to-yellow-500/10',
    ring: 'ring-amber-500/30',
  },
  {
    id: 5,
    name: 'Bamboo Steamer Set 3-tier',
    category: 'Bamboo',
    origin: 'Fujian, China',
    price: 39,
    original: 89,
    rating: 4.8,
    reviews: 744,
    badge: 'Eco Pick',
    badgeColor: 'bg-green-600',
    tags: ['Natural bamboo', '10" diameter', 'Fits any wok'],
    emoji: '🫙',
    gradient: 'from-green-500/20 to-lime-500/10',
    ring: 'ring-green-500/30',
  },
  {
    id: 6,
    name: 'Stainless Stock Pot 12Qt',
    category: 'Stainless Steel',
    origin: 'Guangdong, China',
    price: 109,
    original: 239,
    rating: 4.7,
    reviews: 588,
    badge: 'Bulk Deal',
    badgeColor: 'bg-indigo-500',
    tags: ['18/10 stainless', 'Tri-ply base', 'Stay-cool handles'],
    emoji: '🍲',
    gradient: 'from-indigo-500/20 to-blue-500/10',
    ring: 'ring-indigo-500/30',
  },
]

export default function CookwareSection() {
  const sectionRef = useRef()
  const gridRef    = useRef()
  const [cart, setCart] = useState({})

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelector('.cw-title'),
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )

    gsap.fromTo(
      gridRef.current.children,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
      }
    )
  }, [])

  const handleAdd = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
    // quick bounce animation
    const card = gridRef.current.querySelector(`[data-id="${id}"]`)
    if (card) {
      gsap.fromTo(card, { scale: 1 }, { scale: 1.04, yoyo: true, repeat: 1, duration: 0.15, ease: 'power1.inOut' })
    }
  }

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)

  return (
    <section ref={sectionRef} id="cookware" className="relative py-24 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <div className="cw-title">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Cookware
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Our Products
            </h2>
            <p className="text-gray-500 mt-3 max-w-sm">
              Factory-direct from China's top-rated cookware regions. All prices include QC inspection & shipping.
            </p>
          </div>

          {/* Cart pill */}
          {totalItems > 0 && (
            <div className="glass-strong glow-border px-5 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold text-white">
              🛒 {totalItems} item{totalItems > 1 ? 's' : ''} in cart &nbsp;·&nbsp;
              <span className="text-orange-400">
                ${Object.entries(cart).reduce((sum, [id, qty]) => {
                  const p = PRODUCTS.find((p) => p.id === Number(id))
                  return sum + (p ? p.price * qty : 0)
                }, 0)}
              </span>
            </div>
          )}
        </div>

        {/* Product grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              data-id={p.id}
              className={`glass rounded-3xl overflow-hidden flex flex-col group hover:ring-1 ${p.ring} transition-all duration-300 bg-gradient-to-br ${p.gradient}`}
            >
              {/* Product visual */}
              <div className="relative flex items-center justify-center h-44 text-8xl select-none">
                <span className="group-hover:scale-110 transition-transform duration-500 inline-block">
                  {p.emoji}
                </span>
                <span className={`absolute top-4 left-4 ${p.badgeColor} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
                  {p.badge}
                </span>
                <span className="absolute top-4 right-4 glass px-2 py-1 rounded-lg text-[10px] font-mono text-gray-300">
                  {p.origin}
                </span>
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="text-lg font-bold text-white mb-3 leading-snug">{p.name}</h3>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="glass px-2 py-0.5 rounded-md text-[11px] text-gray-400">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400 text-xs">{'★'.repeat(5)}</div>
                  <span className="text-gray-500 text-xs">{p.rating} ({p.reviews.toLocaleString()})</span>
                </div>

                {/* Price row + CTA */}
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div>
                    <div className="text-2xl font-black text-white">${p.price}</div>
                    <div className="text-xs text-gray-600 line-through">${p.original}</div>
                  </div>

                  <button
                    onClick={() => handleAdd(p.id)}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm text-white transition-all duration-300
                      ${cart[p.id]
                        ? 'bg-emerald-600 hover:bg-emerald-500'
                        : 'bg-orange-600 hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/20'
                      }`}
                  >
                    {cart[p.id] ? `✓ In Cart (${cart[p.id]})` : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-500 text-sm mb-4">Showing 6 of 48 products · More arriving weekly from our factory partners</p>
          <button className="glass-strong px-10 py-4 rounded-2xl font-semibold text-gray-300 hover:text-white transition-all duration-300 hover:glow-border">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  )
}
