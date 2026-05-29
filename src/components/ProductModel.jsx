import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Box, Torus } from '@react-three/drei'
import * as THREE from 'three'

const COLOR_MAP = {
  indigo:  '#4f46e5',
  rose:    '#dc2626',
  emerald: '#059669',
  amber:   '#d97706',
}

export default function ProductModel({ color = 'indigo', scrollY = 0 }) {
  const groupRef  = useRef()
  const sphereRef = useRef()
  const ring1Ref  = useRef()
  const ring2Ref  = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.3 + scrollY * 0.002
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1 + scrollY * 0.001
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.1
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += 0.01
      ring1Ref.current.rotation.z += 0.005
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y += 0.008
      ring2Ref.current.rotation.x -= 0.006
    }
  })

  const hex = COLOR_MAP[color] || COLOR_MAP.indigo

  return (
    <group ref={groupRef}>
      {/* Central distorted sphere */}
      <Sphere ref={sphereRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={hex}
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </Sphere>

      {/* Orbiting torus rings */}
      <Torus ref={ring1Ref} args={[1.7, 0.04, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color={hex} emissive={hex} emissiveIntensity={0.5} roughness={0.2} metalness={0.9} />
      </Torus>
      <Torus ref={ring2Ref} args={[2.1, 0.025, 16, 100]} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <meshStandardMaterial color={hex} emissive={hex} emissiveIntensity={0.3} roughness={0.3} metalness={0.9} />
      </Torus>

      {/* Floating cubes */}
      {[
        [2.2,  0.5,  0,   0.15],
        [-2.0, -0.3, 0.5, 0.12],
        [0.5,  2.2,  -0.3, 0.1],
        [-0.8, -2.1, 0.2,  0.13],
      ].map(([x, y, z, s], i) => (
        <Box key={i} args={[s, s, s]} position={[x, y, z]}>
          <meshStandardMaterial
            color={hex}
            emissive={hex}
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={1}
            transparent
            opacity={0.8}
          />
        </Box>
      ))}
    </group>
  )
}
