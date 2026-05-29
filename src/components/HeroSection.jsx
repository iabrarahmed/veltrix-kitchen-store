import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroCanvas from './HeroCanvas'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection({ color, scrollY }) {
  const headRef    = useRef()
  const subRef     = useRef()
  const ctaRef     = useRef()
  const badgeRef   = useRef()
  const canvasWrap = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(badgeRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo(headRef.current,   { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
      .fromTo(subRef.current,    { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .fromTo(ctaRef.current,    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')

    gsap.to(canvasWrap.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: canvasWrap.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-orange-600/15 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-red-600/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-900/10 blur-3xl" />
      </div>

      {/* 3D Canvas */}
      <div ref={canvasWrap} className="absolute inset-0 z-0">
        <HeroCanvas color={color} scrollY={scrollY} />
      </div>

      {/* Hero Text */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full pt-24">
        <div className="max-w-xl">
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-semibold text-orange-300 uppercase tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            Direct from China · Factory Prices
          </div>

          <h1
            ref={headRef}
            className="text-6xl md:text-8xl font-black leading-none text-white mb-6"
          >
            Cook
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
              Elevated.
            </span>
          </h1>

          <p
            ref={subRef}
            className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md"
          >
            Premium kitchenware sourced directly from China's finest factories. Restaurant-grade cookware, smart gadgets, and elegant accessories — delivered to your door.
          </p>

          <div ref={ctaRef} className="flex items-center gap-4">
            <button className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30">
              Explore Collection
            </button>
            <button className="glass px-8 py-4 rounded-2xl font-semibold text-gray-300 hover:text-white transition-all duration-300">
              View Sourcing ▶
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-500 text-xs">
        <span className="uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
