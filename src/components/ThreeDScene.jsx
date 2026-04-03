import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const RotatingCube = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.7;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#06b6d4" />
    </mesh>
  );
};

const ThreeDScene = () => {
  return (
    <Canvas 
      camera={{ position: [0, 0, 2.5], fov: 75 }} 
      style={{ width: '100%', height: '100%' }}
      performance={{ min: 0.5 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <RotatingCube />
    </Canvas>
  );
};

export default ThreeDScene;
