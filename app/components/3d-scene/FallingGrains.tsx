"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FallingGrains({ count = 500 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 30,
        y: Math.random() * 20,
        z: (Math.random() - 0.5) * 20 - 5,
        speed: 1 + Math.random() * 2,
        rotSpeed: Math.random() * 0.1,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        type: Math.random() > 0.5 ? 0 : 1 // 0 for rice, 1 for wheat
      });
    }
    return temp;
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    particles.forEach((particle, i) => {
      particle.y -= particle.speed * delta;
      particle.rx += particle.rotSpeed;
      particle.ry += particle.rotSpeed;
      
      if (particle.y < -2) {
        particle.y = 20; // reset to top
      }
      
      dummy.position.set(particle.x, particle.y, particle.z);
      dummy.rotation.set(particle.rx, particle.ry, 0);
      dummy.scale.set(0.1, 0.2, 0.1);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined as any, undefined as any, count]} castShadow receiveShadow>
      <capsuleGeometry args={[0.5, 1, 4, 8]} />
      <meshStandardMaterial color="#fef08a" roughness={0.3} metalness={0.1} />
    </instancedMesh>
  );
}
