import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COLLECTIONS = [
  { key: 'indigo',  label: 'Carbon Steel',  sub: 'Woks & Pans',       hex: '#4f46e5', ring: 'ring-indigo-500' },
  { key: 'rose',    label: 'Cast Iron',      sub: 'Dutch Ovens',       hex: '#f43f5e', ring: 'ring-rose-500'   },
  { key: 'emerald', label: 'Stainless Pro',  sub: 'Knife Sets',        hex: '#10b981', ring: 'ring-emerald-500' },
  { key: 'amber',   label: 'Ceramic Coat',   sub: 'Non-stick Series',  hex: '#f59e0b', ring: 'ring-amber-500'  },
]

export default function ColorSwitcher({ activeColor, onChange }) {
  const sectionRef = useRef()
  const titleRef   = useRef()
  const cardsRef   = useRef()

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    )
    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, scale: 0.8, y: 30 },
      {
        opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    )
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Our Collections
        </p>
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-black text-white mb-4">
          Choose Your Series
        </h2>
        <p className="text-gray-500 mb-12 max-w-md mx-auto">
          Each line is precision-crafted at our partner factories and rigorously quality-tested before shipment.
        </p>

        <div ref={cardsRef} className="flex flex-wrap justify-center gap-4">
          {COLLECTIONS.map((c) => (
            <button
              key={c.key}
              onClick={() => onChange(c.key)}
              className={`glass rounded-2xl px-8 py-5 flex flex-col items-center gap-3 transition-all duration-300
                ${activeColor === c.key ? 'ring-2 ' + c.ring + ' scale-105 bg-white/10' : 'hover:bg-white/5'}`}
            >
              <div
                className="w-10 h-10 rounded-full shadow-lg"
                style={{ background: c.hex, boxShadow: `0 0 20px ${c.hex}66` }}
              />
              <span className="text-sm font-bold text-white">{c.label}</span>
              <span className="text-xs text-gray-400">{c.sub}</span>
              {activeColor === c.key && (
                <span className="text-[10px] uppercase tracking-widest text-gray-400">Selected</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
