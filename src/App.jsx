import { useState, useEffect } from 'react'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ColorSwitcher from './components/ColorSwitcher'
import FeaturesSection from './components/FeaturesSection'
import ShowcaseSection from './components/ShowcaseSection'
import CookwareSection from './components/CookwareSection'
import AddToCart from './components/AddToCart'
import Footer from './components/Footer'

export default function App() {
  const [color, setColor]   = useState('indigo')
  const [scrollY, setScrollY] = useState(0)

  useLenis()

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="bg-gray-950 min-h-screen font-display">
      <Navbar />
      <HeroSection color={color} scrollY={scrollY} />
      <ColorSwitcher activeColor={color} onChange={setColor} />
      <CookwareSection />
      <FeaturesSection />
      <ShowcaseSection />
      <AddToCart activeColor={color} />
      <Footer />
    </div>
  )
}
