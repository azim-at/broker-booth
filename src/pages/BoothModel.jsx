import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Plane, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

const BoothModel = ({ boothId }) => {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(null);

  // Subtle rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  // Modern booth structure
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Floor */}
      <RoundedBox
        args={[8, 0.2, 8]}
        position={[0, -0.1, 0]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#2a2a3e"
          metalness={0.3}
          roughness={0.7}
        />
      </RoundedBox>

      {/* Back Wall */}
      <RoundedBox
        args={[8, 4, 0.2]}
        position={[0, 2, -4]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered('back-wall')}
        onPointerOut={() => setHovered(null)}
      >
        <meshStandardMaterial
          color={hovered === 'back-wall' ? '#4a4a6e' : '#3a3a5e'}
          metalness={0.2}
          roughness={0.8}
        />
      </RoundedBox>

      {/* Left Wall */}
      <RoundedBox
        args={[0.2, 4, 8]}
        position={[-4, 2, 0]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered('left-wall')}
        onPointerOut={() => setHovered(null)}
      >
        <meshStandardMaterial
          color={hovered === 'left-wall' ? '#4a4a6e' : '#3a3a5e'}
          metalness={0.2}
          roughness={0.8}
        />
      </RoundedBox>

      {/* Right Wall */}
      <RoundedBox
        args={[0.2, 4, 8]}
        position={[4, 2, 0]}
        radius={0.05}
        smoothness={4}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered('right-wall')}
        onPointerOut={() => setHovered(null)}
      >
        <meshStandardMaterial
          color={hovered === 'right-wall' ? '#4a4a6e' : '#3a3a5e'}
          metalness={0.2}
          roughness={0.8}
        />
      </RoundedBox>

      {/* Glass Partition */}
      <Box
        args={[6, 3, 0.1]}
        position={[0, 1.5, 2]}
        castShadow
        onPointerOver={() => setHovered('glass')}
        onPointerOut={() => setHovered(null)}
      >
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.3}
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </Box>

      {/* Desk */}
      <group position={[0, 0, -2]}>
        {/* Desk Top */}
        <RoundedBox
          args={[4, 0.1, 2]}
          position={[0, 0.85, 0]}
          radius={0.02}
          smoothness={4}
          castShadow
          receiveShadow
          onPointerOver={() => setHovered('desk')}
          onPointerOut={() => setHovered(null)}
        >
          <meshStandardMaterial
            color={hovered === 'desk' ? '#8b7355' : '#6b5345'}
            metalness={0.1}
            roughness={0.6}
          />
        </RoundedBox>

        {/* Desk Legs */}
        <Box args={[0.1, 0.8, 0.1]} position={[-1.8, 0.4, -0.8]} castShadow>
          <meshStandardMaterial color="#4a4a4a" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[1.8, 0.4, -0.8]} castShadow>
          <meshStandardMaterial color="#4a4a4a" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[-1.8, 0.4, 0.8]} castShadow>
          <meshStandardMaterial color="#4a4a4a" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[0.1, 0.8, 0.1]} position={[1.8, 0.4, 0.8]} castShadow>
          <meshStandardMaterial color="#4a4a4a" metalness={0.8} roughness={0.2} />
        </Box>
      </group>

      {/* Chair */}
      <group position={[0, 0, 0]}>
        {/* Seat */}
        <RoundedBox
          args={[1, 0.15, 1]}
          position={[0, 0.5, 0]}
          radius={0.05}
          smoothness={4}
          castShadow
          onPointerOver={() => setHovered('chair')}
          onPointerOut={() => setHovered(null)}
        >
          <meshStandardMaterial
            color={hovered === 'chair' ? '#2a5a8a' : '#1a4a7a'}
            metalness={0.2}
            roughness={0.8}
          />
        </RoundedBox>

        {/* Backrest */}
        <RoundedBox
          args={[1, 1.2, 0.15]}
          position={[0, 1.1, -0.4]}
          radius={0.05}
          smoothness={4}
          castShadow
        >
          <meshStandardMaterial
            color={hovered === 'chair' ? '#2a5a8a' : '#1a4a7a'}
            metalness={0.2}
            roughness={0.8}
          />
        </RoundedBox>

        {/* Chair Base */}
        <Box args={[0.05, 0.5, 0.05]} position={[0, 0.25, 0]} castShadow>
          <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
        </Box>
      </group>

      {/* Decorative Elements */}
      {/* Wall-mounted Light Panels */}
      <RoundedBox
        args={[2, 0.5, 0.05]}
        position={[-2, 3, -3.9]}
        radius={0.02}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
        />
      </RoundedBox>

      <RoundedBox
        args={[2, 0.5, 0.05]}
        position={[2, 3, -3.9]}
        radius={0.02}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.5}
        />
      </RoundedBox>

      {/* Plant (Simple representation) */}
      <group position={[-3, 0, -3]}>
        {/* Pot */}
        <Box args={[0.4, 0.5, 0.4]} position={[0, 0.25, 0]} castShadow>
          <meshStandardMaterial color="#8b4513" roughness={0.9} />
        </Box>
        {/* Plant leaves */}
        <Box args={[0.3, 1, 0.1]} position={[0, 0.8, 0]} castShadow>
          <meshStandardMaterial color="#10b981" roughness={0.8} />
        </Box>
        <Box args={[0.1, 1, 0.3]} position={[0, 0.8, 0]} castShadow>
          <meshStandardMaterial color="#059669" roughness={0.8} />
        </Box>
      </group>

      {/* Ambient Light Sources */}
      <pointLight position={[0, 3.5, 0]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-2, 2, -3]} intensity={0.3} color="#3b82f6" />
      <pointLight position={[2, 2, -3]} intensity={0.3} color="#8b5cf6" />

      {/* Logo/Text on back wall */}
      <Text
        position={[0, 3, -3.85]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
      >
        BROKER BOOTH
      </Text>
    </group>
  );
};

export default BoothModel;
