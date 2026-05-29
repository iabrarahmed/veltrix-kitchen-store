import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COLLECTION_NAMES = {
  indigo:  'Carbon Steel Wok Set',
  rose:    'Cast Iron Dutch Oven',
  emerald: 'Pro Knife Collection',
  amber:   'Ceramic Non-stick Pan',
}

const COLLECTION_PRICES = {
  indigo:  89,
  rose:    129,
  emerald: 149,
  amber:   69,
}

const COLLECTION_ORIGINAL = {
  indigo:  199,
  rose:    279,
  emerald: 320,
  amber:   159,
}

export default function AddToCart({ activeColor }) {
  const sectionRef = useRef()
  const panelRef   = useRef()
  const [qty, setQty]     = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      { y: 120, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )
  }, [])

  const handleAdd = () => {
    setAdded(true)
    gsap.fromTo(
      panelRef.current,
      { scale: 1 },
      { scale: 1.03, yoyo: true, repeat: 1, duration: 0.15, ease: 'power1.inOut' }
    )
    setTimeout(() => setAdded(false), 2500)
  }

  const price    = COLLECTION_PRICES[activeColor]
  const original = COLLECTION_ORIGINAL[activeColor]
  const savings  = original - price
  const savePct  = Math.round((savings / original) * 100)

  return (
    <section ref={sectionRef} className="relative py-24 px-8">
      <div className="max-w-4xl mx-auto">
        <div
          ref={panelRef}
          className="glass-strong glow-border rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-10"
        >
          {/* Product summary */}
          <div className="flex-1">
            <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-2">
              Veltrix Kitchen — {COLLECTION_NAMES[activeColor]}
            </p>
            <h2 className="text-4xl font-black text-white mb-4 leading-tight">
              Upgrade Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                Kitchen.
              </span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Factory-direct pricing from China. Includes care guide, seasoning kit, and a 2-year manufacturer warranty. Free shipping on all orders.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-4">
              {['🚢 Ships from China', '✅ QC Inspected', '🔄 30-day returns'].map((b) => (
                <span key={b} className="glass px-3 py-1 rounded-full text-xs text-gray-300">{b}</span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex text-amber-400 text-sm">★★★★★</div>
              <span className="text-gray-500 text-sm">4.8 from 2,641 verified buyers</span>
            </div>
          </div>

          {/* Purchase controls */}
          <div className="flex flex-col items-center gap-6 min-w-[220px]">
            <div className="text-center">
              <div className="text-5xl font-black text-white">${price}</div>
              <div className="text-gray-500 text-sm mt-1 line-through">${original}</div>
              <div className="text-emerald-400 text-xs font-semibold mt-1">
                Save ${savings} — {savePct}% off factory price
              </div>
            </div>

            {/* Qty picker */}
            <div className="flex items-center glass rounded-xl overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-5 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-xl font-bold"
              >
                −
              </button>
              <span className="px-5 py-3 text-white font-semibold w-12 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-5 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-xl font-bold"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`w-full py-4 rounded-2xl font-black text-white text-lg transition-all duration-300
                ${added
                  ? 'bg-emerald-500 scale-105 shadow-lg shadow-emerald-500/30'
                  : 'bg-orange-600 hover:bg-orange-500 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30'
                }`}
            >
              {added ? '✓ Added to Cart' : `Add to Cart — $${price * qty}`}
            </button>

            <button className="w-full glass py-4 rounded-2xl font-semibold text-gray-300 hover:text-white transition-all duration-300">
              Buy Now — 1-click
            </button>

            <p className="text-gray-600 text-xs text-center">
              Free shipping · 30-day returns · Secure checkout
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
