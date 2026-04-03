import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const RotatingCube = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta;
      meshRef.current.rotation.y += delta;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
};

const ThreeDScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 75 }} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <RotatingCube />
    </Canvas>
  );
};

export default ThreeDScene;