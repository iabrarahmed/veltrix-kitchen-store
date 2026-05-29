import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Canvas } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Float, Environment } from '@react-three/drei'

gsap.registerPlugin(ScrollTrigger)

function FloatingOrb({ position, color, distort = 0.4, speed = 2, size = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={3}
          roughness={0.1}
          metalness={0.8}
          envMapIntensity={1}
        />
      </Sphere>
    </Float>
  )
}

const PARALLAX_CARDS = [
  { speed: -0.3, label: 'Material', title: 'Carbon Steel',   value: '1.5mm thick',   z: 0    },
  { speed:  0.2, label: 'Finish',   title: 'Seasoned Wok',   value: '6-layer coat',  z: -0.5 },
  { speed: -0.1, label: 'Handle',   title: 'Riveted Steel',  value: 'Heat-safe grip', z: -1  },
]

export default function ShowcaseSection() {
  const sectionRef = useRef()
  const cardsRef   = useRef([])

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      const speed = PARALLAX_CARDS[i].speed
      gsap.to(card, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end:   'bottom top',
          scrub: true,
        },
      })
    })

    gsap.fromTo(
      sectionRef.current.querySelector('.showcase-title'),
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen py-24 px-8 overflow-hidden">
      {/* 3D background orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true, antialias: true }} style={{ background: 'transparent' }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#f97316" />
          <pointLight position={[-5, -3, -5]} intensity={1} color="#ef4444" />
          <FloatingOrb position={[-4, 2, -2]}  color="#f97316" distort={0.5} size={1.2} />
          <FloatingOrb position={[4, -1, -3]}  color="#ef4444" distort={0.3} size={0.9} speed={1.5} />
          <FloatingOrb position={[0, -3, -4]}  color="#fbbf24" distort={0.4} size={0.7} speed={2.5} />
          <Environment preset="night" />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="showcase-title text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Product Detail
          </p>
          <h2 className="showcase-title text-4xl md:text-6xl font-black text-white">
            Crafted for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
              Perfection
            </span>
          </h2>
        </div>

        {/* Parallax depth cards */}
        <div className="relative flex flex-col md:flex-row gap-6 items-start justify-center">
          {PARALLAX_CARDS.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="glass-strong rounded-3xl p-8 flex-1 max-w-sm"
              style={{ marginTop: i % 2 === 1 ? '4rem' : '0' }}
            >
              <p className="text-xs font-mono text-orange-400 mb-4 uppercase tracking-widest">
                {card.label}
              </p>
              <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mb-4">
                {card.value}
              </div>
              <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-500"
                  style={{ width: `${70 + i * 10}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
