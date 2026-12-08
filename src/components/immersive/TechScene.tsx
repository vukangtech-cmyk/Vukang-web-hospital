import React, { MutableRefObject, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function Scanner({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const bed = useRef<THREE.Mesh>(null);
  useFrame(({ camera, pointer }) => {
    const p = progress.current; // 0 → 1 driven by GSAP ScrollTrigger
    const ang = -0.5 + p * 1.3;
    camera.position.x += (Math.sin(ang) * 7 + pointer.x * 0.6 - camera.position.x) * 0.06;
    camera.position.z += (Math.cos(ang) * 7 - camera.position.z) * 0.06;
    camera.position.y += (1.6 + p * 1.4 - camera.position.y) * 0.06;
    camera.lookAt(0, 0.9, 0);
    if (group.current) group.current.rotation.y = Math.sin(p * Math.PI) * 0.15;
    if (bed.current) bed.current.position.z = -1.6 + p * 2.6; // bed slides into gantry
  });
  return (
    <group ref={group}>
      {/* Gantry (illustrative, not a specific device) */}
      <mesh position={[0, 1.2, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.35, 0.55, 24, 64]} />
        <meshStandardMaterial color="#f4f8f9" roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh position={[0, 1.2, 0.05]}>
        <torusGeometry args={[0.98, 0.04, 12, 64]} />
        <meshStandardMaterial color="#8BE9E3" emissive="#8BE9E3" emissiveIntensity={0.9} />
      </mesh>
      {/* Gantry stands */}
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0.35, 0]}>
          <boxGeometry args={[0.5, 0.7, 1.1]} />
          <meshStandardMaterial color="#dfe9ec" />
        </mesh>
      ))}
      {/* Patient table */}
      <mesh ref={bed} position={[0, 0.78, -1.6]}>
        <boxGeometry args={[0.9, 0.12, 3.6]} />
        <meshStandardMaterial color="#102B46" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.4, -1.6]}>
        <boxGeometry args={[0.35, 0.7, 0.35]} />
        <meshStandardMaterial color="#cfd9dd" />
      </mesh>
      {/* Console monitors */}
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh position={[-3, 1.8, -1]} rotation={[0, 0.5, 0]}>
          <boxGeometry args={[1.5, 0.9, 0.06]} />
          <meshStandardMaterial color="#0b1c2e" emissive="#0D4F4B" emissiveIntensity={0.8} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[3, 2.1, -1.2]} rotation={[0, -0.5, 0]}>
          <boxGeometry args={[1.1, 0.7, 0.06]} />
          <meshStandardMaterial color="#0b1c2e" emissive="#8BE9E3" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[7, 48]} />
        <meshStandardMaterial color="#1a3a57" roughness={0.85} />
      </mesh>
    </group>
  );
}

/** Illustrative 3D diagnostic suite. Does not represent actual hospital equipment. */
export default function TechScene({ progress, active }: { progress: MutableRefObject<number>; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [-3, 1.6, 6], fov: 40 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <color attach="background" args={['#102B46']} />
      <fog attach="fog" args={['#102B46', 9, 20]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.6} />
      <pointLight position={[0, 1.2, 1.5]} intensity={8} color="#8BE9E3" distance={6} />
      <Scanner progress={progress} />
    </Canvas>
  );
}
