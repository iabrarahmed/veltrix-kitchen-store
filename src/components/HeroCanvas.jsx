import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, Stars } from '@react-three/drei'
import ProductModel from './ProductModel'

export default function HeroCanvas({ color, scrollY }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#6366f1" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#f43f5e" />
      <pointLight position={[0, 10, -10]} intensity={1.5} color="#10b981" />

      <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

      <ProductModel color={color} scrollY={scrollY} />

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.4}
        scale={8}
        blur={2}
        far={4}
      />

      <Environment preset="city" />
    </Canvas>
  )
}
