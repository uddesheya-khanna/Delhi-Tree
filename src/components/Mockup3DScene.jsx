import { useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Float, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function Tree({ position, scale = 1 }) {
  const ref = useRef()
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <coneGeometry args={[0.3, 1, 6]} />
        <meshStandardMaterial color="#22c55e" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 0.5, 6]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Building({ position, size, color }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
    </mesh>
  )
}

function StreetScene({ isAfter }) {
  const trees = []
  for (let i = 0; i < 24; i++) {
    const x = (i % 6) * 2 - 5
    const z = Math.floor(i / 6) * 2 - 2
    trees.push(<Tree key={i} position={[x, 0, z]} scale={isAfter ? 1 : 0.1} />)
  }

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={isAfter ? '#86efac' : '#9ca3af'}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Buildings */}
      <Building position={[-8, 2, 0]} size={[3, 4, 4]} color="#e5e7eb" />
      <Building position={[8, 1.5, 0]} size={[2.5, 3, 3]} color="#d1d5db" />
      <Building position={[-6, 1, 5]} size={[2, 2, 2]} color="#f3f4f6" />
      <Building position={[6, 2.5, -4]} size={[3, 5, 3]} color="#e5e7eb" />

      {/* Trees */}
      {trees}
    </group>
  )
}

export function Mockup3DScene({ isAfter = true, spot }) {
  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-sky-100">
      <Canvas
        shadows
        camera={{ position: [0, 6, 12], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={isAfter ? 0.6 : 0.4} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={isAfter ? 1.2 : 0.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={50}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        <color attach="background" args={[isAfter ? '#e0f2fe' : '#fef2f2']} />
        <Suspense fallback={null}>
          <StreetScene isAfter={isAfter} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          maxDistance={25}
        />
      </Canvas>
    </div>
  )
}
