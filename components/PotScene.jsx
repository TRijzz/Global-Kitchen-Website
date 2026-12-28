'use client';
import { Canvas } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { colors } from '../lib/catalog';
import * as THREE from 'three';

function Pot({ id, color, floating }) {
  const { scene } = useGLTF('/models/' + id + '.glb');
  const group = useRef();
  const mesh = useRef();
  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    if (floating && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      group.current.rotation.y += dt * .22;
      group.current.rotation.z = -.13 + Math.sin(t * 1.1) * .025;
      group.current.position.y = Math.sin(t * 1.5) * .055;
    }
  });
  return <group ref={group} rotation={[.08, .35, -.1]}><primitive ref={mesh} object={scene.clone()} /></group>;
}

function ColoredPot({ id, color, floating }) {
  const { scene } = useGLTF('/models/' + id + '.glb');
  const group = useRef();
  const clone = useRef(null);
  if (!clone.current || clone.current.id !== id) {
    const model = scene.clone(true);
    model.traverse(o => { if (o.isMesh) o.material = o.material.clone(); });
    clone.current = { id, model };
  }
  clone.current.model.traverse(o => {
    if (o.isMesh) {
      o.material.color.set(colors[color] || '#f1e8d7');
      o.material.needsUpdate = true;
    }
  });
  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    if (floating && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      group.current.rotation.y += dt * .18;
      group.current.rotation.z = -.14 + Math.sin(t * 1.1) * .025;
      group.current.position.y = Math.sin(t * 1.5) * .055;
    }
  });
  return <group ref={group} rotation={[.08, .35, -.14]}><primitive object={clone.current.model} /></group>;
}

export default function PotScene({ id = '8000', color = 'Terracotta', floating = false }) {
  return <Canvas camera={{ position: [3, 2.0, 4.8], fov: 38 }} dpr={[1, 1.7]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.7} />
    <directionalLight position={[3, 5, 4]} intensity={3} color="#fff2de" />
    <directionalLight position={[-4, 2, -3]} intensity={2} color="#d5edff" />
    <Suspense fallback={null}>
      <ColoredPot key={id} id={id} color={color} floating={floating} />
      <ContactShadows position={[0, -1.05, 0]} opacity={.23} scale={4} blur={3} far={2} />
    </Suspense>
  </Canvas>;
}
