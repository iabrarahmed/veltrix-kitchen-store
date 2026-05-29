import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    icon: '🏭',
    title: 'Direct Factory Sourcing',
    desc: 'We partner directly with ISO-certified factories in Guangdong, Zhejiang, and Fujian — cutting out middlemen and delivering savings of up to 60% vs retail.',
    stat: '60% off',
  },
  {
    icon: '🔥',
    title: 'Professional-Grade Heat',
    desc: 'Our carbon steel woks and cast iron pans are built for temperatures up to 1200°F — the same grade used in Michelin-star restaurant kitchens.',
    stat: '1200°F',
  },
  {
    icon: '🚢',
    title: 'Global Logistics',
    desc: 'Consolidated shipping from Shenzhen port. Orders land at your door in 7–14 business days with full customs handling and real-time tracking.',
    stat: '7–14 days',
  },
  {
    icon: '✅',
    title: 'Quality Guarantee',
    desc: 'Every batch undergoes third-party QC inspection before leaving China. 2-year warranty on all cookware. No-questions-asked returns within 30 days.',
    stat: '2-yr warranty',
  },
]

export default function FeaturesSection() {
  const sectionRef = useRef()
  const pinRef     = useRef()

  useEffect(() => {
    const cards = pinRef.current.querySelectorAll('.feature-card')

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: `+=${cards.length * 250}`,
      pin: true,
      pinSpacing: true,
    })

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: i % 2 === 0 ? -80 : 80, scale: 0.9 },
        {
          opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top+=${i * 200} top`,
            end:   `top+=${i * 200 + 200} top`,
            scrub: 0.5,
          },
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div ref={pinRef} className="min-h-screen flex flex-col items-center justify-center px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Why Veltrix
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Sourced Smart,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
              Built to Last
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="feature-card glass rounded-3xl p-8 flex gap-5 hover:bg-white/8 transition-all duration-500"
            >
              <div className="text-4xl mt-1">{f.icon}</div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{f.title}</h3>
                  <span className="glass px-2 py-0.5 rounded text-xs font-mono text-orange-300">
                    {f.stat}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
