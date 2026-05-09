"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function RiceField({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      // Position rice primarily on the left side
      const x = (Math.random() - 1.0) * 20; 
      const z = (Math.random() - 0.5) * 20 - 5;
      const scale = 0.5 + Math.random() * 0.5;
      temp.push({ x, z, scale, phase: Math.random() * Math.PI * 2 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    
    particles.forEach((particle, i) => {
      dummy.position.set(particle.x, 0, particle.z);
      dummy.scale.set(particle.scale, particle.scale, particle.scale);
      
      const swayX = Math.sin(time * 0.5 + particle.phase) * 0.1;
      const swayZ = Math.cos(time * 0.3 + particle.phase) * 0.1;
      
      dummy.rotation.set(swayZ, 0, swayX);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined as any, undefined as any, count]} castShadow receiveShadow>
      <cylinderGeometry args={[0.02, 0.05, 1.2, 4]} />
      <meshStandardMaterial color="#4a7c59" roughness={0.8} />
    </instancedMesh>
  );
}
