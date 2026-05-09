import { Environment } from "@react-three/drei";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.4} color="#fffcf5" />
      <directionalLight 
        position={[10, 10, -5]} 
        intensity={1.5} 
        color="#ffecd1" 
        castShadow 
        shadow-mapSize-width={2048} 
        shadow-mapSize-height={2048} 
      />
      <Environment preset="sunset" />
      <fog attach="fog" args={['#d1b075', 5, 25]} />
    </>
  );
}
