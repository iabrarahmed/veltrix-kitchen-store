import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Navbar() {
  const ref = useRef()

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    )
  }, [])

  return (
    <nav
      ref={ref}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 glass"
    >
      <div className="flex flex-col leading-none">
        <span className="text-lg font-black tracking-widest text-white">VELTRIX</span>
        <span className="text-[10px] font-medium tracking-widest text-indigo-400 uppercase">Services LLC</span>
      </div>

      <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
        {['Cookware', 'Collections', 'Sourcing', 'About'].map((item) => (
          <li key={item} className="hover:text-white transition-colors cursor-pointer">
            {item}
          </li>
        ))}
      </ul>

      <button className="glass-strong glow-border px-5 py-2 rounded-full text-sm font-semibold text-white hover:bg-indigo-500/20 transition-all duration-300">
        Shop Now
      </button>
    </nav>
  )
}
