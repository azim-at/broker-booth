import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  RoundedBox,
  Box,
  Text,
  Cylinder,
  Environment,
  ContactShadows,
  Float,
  Sphere,
  MeshReflectorMaterial,
  useGLTF,
  Cone
} from '@react-three/drei';
import { gsap } from 'gsap';
import * as THREE from 'three';
import './Interactive3DBooth.css';

// LED Panel with realistic glow and glass - NO FLICKERING
const LEDPanel = ({ position, rotation, title, info, isActive, onClick, color }) => {
  const panelRef = useRef();
  const emissiveIntensityRef = useRef(isActive ? 1.2 : 0.1);

  useFrame(() => {
    if (panelRef.current) {
      // Smooth transition instead of pulsing
      const target = isActive ? 1.2 : 0.1;
      emissiveIntensityRef.current += (target - emissiveIntensityRef.current) * 0.1;
      panelRef.current.material.emissiveIntensity = emissiveIntensityRef.current;
    }
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Brushed aluminum frame */}
      <RoundedBox args={[1.4, 1, 0.12]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#2a2a2a"
          metalness={0.9}
          roughness={0.25}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          envMapIntensity={1.2}
        />
      </RoundedBox>

      {/* LED screen with proper glass material */}
      <RoundedBox
        ref={panelRef}
        args={[1.28, 0.88, 0.04]}
        radius={0.01}
        smoothness={4}
        position={[0, 0, 0.04]}
        onClick={onClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'default'}
      >
        <meshPhysicalMaterial
          color={isActive ? color : '#0a0a0a'}
          emissive={isActive ? color : '#0a0a0a'}
          emissiveIntensity={isActive ? 1.2 : 0.1}
          metalness={0}
          roughness={0.05}
          transmission={0}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={0.5}
          envMapIntensity={0.8}
        />
      </RoundedBox>

      {/* Static light - no animation to prevent flicker */}
      {isActive && (
        <pointLight
          position={[0, 0, 0.25]}
          color={color}
          intensity={1.2}
          distance={2.5}
          decay={2}
        />
      )}

      {/* Content */}
      {isActive ? (
        <group position={[0, 0, 0.09]}>
          {info.map((line, idx) => (
            <Text
              key={idx}
              position={[0, 0.3 - idx * 0.15, 0]}
              fontSize={0.09}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              maxWidth={1.1}
              outlineWidth={0.008}
              outlineColor="#000000"
            >
              {line}
            </Text>
          ))}
        </group>
      ) : (
        <Text
          position={[0, 0, 0.09]}
          fontSize={0.14}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          outlineWidth={0.008}
          outlineColor="#000000"
        >
          {title}
        </Text>
      )}

      {/* Polished chrome stand */}
      <Cylinder args={[0.04, 0.05, 0.7]} position={[0, -0.85, 0]}>
        <meshPhysicalMaterial
          color="#f0f0f0"
          metalness={1}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.03}
          envMapIntensity={1.5}
        />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.06]} position={[0, -1.22, 0]}>
        <meshPhysicalMaterial
          color="#d0d0d0"
          metalness={0.98}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.3}
        />
      </Cylinder>
    </group>
  );
};

// Modern Brochure Stand with acrylic holder
const BrochureStand = ({ position, onClick, isActive }) => {
  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>
      {/* Chrome stand body */}
      <RoundedBox args={[0.5, 1, 0.3]} position={[0, 0.5, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color={isActive ? '#3b82f6' : '#1a1a1a'}
          metalness={0.9}
          roughness={0.2}
          emissive={isActive ? '#3b82f6' : '#000000'}
          emissiveIntensity={isActive ? 0.6 : 0}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </RoundedBox>

      {/* Acrylic brochure holder */}
      <Box args={[0.4, 0.5, 0.05]} position={[0, 0.7, 0.175]}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0.05}
          transmission={0.9}
          thickness={0.5}
          clearcoat={1}
          ior={1.5}
        />
      </Box>

      {/* Glossy brochures */}
      {[0, 1, 2].map((i) => (
        <Box key={i} args={[0.35, 0.02, 0.23]} position={[0, 0.72 + i * 0.03, 0.19]} rotation={[0.1, 0, 0]}>
          <meshPhysicalMaterial
            color={['#3b82f6', '#8b5cf6', '#ec4899'][i]}
            metalness={0.2}
            roughness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Box>
      ))}

      {/* Info panel when active */}
      {isActive && (
        <group position={[0, 1.4, 0]}>
          <RoundedBox args={[0.8, 0.35, 0.05]} radius={0.02}>
            <meshPhysicalMaterial
              color="#1a1a1a"
              emissive="#3b82f6"
              emissiveIntensity={0.5}
              metalness={0.8}
              roughness={0.2}
            />
          </RoundedBox>
          <Text fontSize={0.08} color="#ffffff" anchorX="center" maxWidth={0.7} position={[0, 0, 0.03]}>
            Company Brochures{'\n'}Download Materials
          </Text>
        </group>
      )}
    </group>
  );
};

// Premium Display Table with glass top
const DisplayTable = ({ position, onClick, isActive }) => {
  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>
      {/* Glass table top */}
      <RoundedBox args={[1.2, 0.08, 0.8]} position={[0, 0.7, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color={isActive ? '#8b5cf6' : '#ffffff'}
          metalness={0.1}
          roughness={0.05}
          transmission={0.85}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive={isActive ? '#8b5cf6' : '#000000'}
          emissiveIntensity={isActive ? 0.2 : 0}
          ior={1.5}
        />
      </RoundedBox>

      {/* Chrome legs */}
      {[[-0.5, 0.4], [0.5, 0.4], [-0.5, -0.3], [0.5, -0.3]].map((pos, i) => (
        <Cylinder key={i} args={[0.04, 0.04, 0.7]} position={[pos[0], 0.35, pos[1]]}>
          <meshPhysicalMaterial
            color="#c0c0c0"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </Cylinder>
      ))}

      {/* Premium product boxes with metallic finish */}
      <RoundedBox args={[0.3, 0.15, 0.3]} position={[-0.3, 0.82, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#ec4899"
          metalness={0.4}
          roughness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.2}
          emissive="#ec4899"
          emissiveIntensity={isActive ? 0.3 : 0}
        />
      </RoundedBox>
      <RoundedBox args={[0.25, 0.2, 0.25]} position={[0.3, 0.84, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#3b82f6"
          metalness={0.4}
          roughness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.2}
          emissive="#3b82f6"
          emissiveIntensity={isActive ? 0.3 : 0}
        />
      </RoundedBox>

      {/* Info panel when active */}
      {isActive && (
        <group position={[0, 1.3, 0]}>
          <RoundedBox args={[1, 0.4, 0.05]} radius={0.02}>
            <meshPhysicalMaterial
              color="#1a1a1a"
              emissive="#8b5cf6"
              emissiveIntensity={0.5}
              metalness={0.8}
              roughness={0.2}
            />
          </RoundedBox>
          <Text fontSize={0.09} color="#ffffff" anchorX="center" maxWidth={0.9} position={[0, 0, 0.03]}>
            Premium Products{'\n'}Innovation Showcase
          </Text>
        </group>
      )}

      {/* Under-table lighting */}
      {isActive && (
        <pointLight position={[0, 0.6, 0]} color="#8b5cf6" intensity={0.8} distance={1.5} />
      )}
    </group>
  );
};

// Premium Large LED Screen with realistic display - NO FLICKERING
const TVScreen = ({ position, rotation, onClick, isActive }) => {
  const screenRef = useRef();
  const emissiveIntensityRef = useRef(isActive ? 1.4 : 0.05);

  useFrame(() => {
    if (screenRef.current) {
      // Smooth transition instead of pulsing
      const target = isActive ? 1.4 : 0.05;
      emissiveIntensityRef.current += (target - emissiveIntensityRef.current) * 0.08;
      screenRef.current.material.emissiveIntensity = emissiveIntensityRef.current;
    }
  });

  return (
    <group position={position} rotation={rotation} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>
      {/* Matte black metal bezel */}
      <RoundedBox args={[1.5, 0.95, 0.06]} position={[0, 0, -0.02]} radius={0.01} smoothness={4}>
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.85}
          roughness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
          envMapIntensity={1.0}
        />
      </RoundedBox>

      {/* LED Screen with anti-glare glass */}
      <RoundedBox
        ref={screenRef}
        args={[1.42, 0.87, 0.03]}
        radius={0.005}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color={isActive ? '#3b82f6' : '#0a0a0a'}
          emissive={isActive ? '#3b82f6' : '#0a0a0a'}
          emissiveIntensity={isActive ? 1.4 : 0.05}
          metalness={0}
          roughness={0.08}
          transmission={0}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={0.3}
          envMapIntensity={0.6}
        />
      </RoundedBox>

      {/* Static screen glow - no flicker */}
      {isActive && (
        <>
          <pointLight position={[0, 0, 0.35]} color="#3b82f6" intensity={1.5} distance={3} decay={2} />
          <pointLight position={[0, 0, -0.2]} color="#3b82f6" intensity={0.3} distance={1.2} decay={2} />
        </>
      )}

      {/* Polished chrome stand base */}
      <RoundedBox args={[0.35, 0.06, 0.25]} position={[0, -0.54, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#c0c0c0"
          metalness={1}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.4}
        />
      </RoundedBox>
      <Cylinder args={[0.04, 0.05, 0.17]} position={[0, -0.45, 0]}>
        <meshPhysicalMaterial
          color="#d0d0d0"
          metalness={1}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.5}
        />
      </Cylinder>

      {/* Content when active */}
      {isActive && (
        <group position={[0, 0, 0.03]}>
          <Text
            fontSize={0.13}
            color="#ffffff"
            anchorX="center"
            position={[0, 0.25, 0]}
            fontWeight={700}
            outlineWidth={0.006}
            outlineColor="#000000"
          >
            LIVE DEMO
          </Text>
          <Text
            fontSize={0.08}
            color="#e0e0e0"
            anchorX="center"
            maxWidth={1.2}
            position={[0, 0.05, 0]}
            lineHeight={1.3}
          >
            Interactive Presentation{'\n'}Watch Our Solutions{'\n'}In Real-Time
          </Text>
        </group>
      )}
    </group>
  );
};

// Interactive Information Kiosk
const InfoKiosk = ({ position, onClick, isActive }) => {
  const screenRef = useRef();
  const emissiveIntensityRef = useRef(0.5);

  useFrame(() => {
    // Smooth transition for screen glow
    const target = isActive ? 2.0 : 0.5;
    emissiveIntensityRef.current += (target - emissiveIntensityRef.current) * 0.08;
    if (screenRef.current) {
      screenRef.current.emissiveIntensity = emissiveIntensityRef.current;
    }
  });

  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>

      {/* Kiosk base - premium metal */}
      <Box args={[0.5, 1.2, 0.4]} position={[0, 0.6, 0]}>
        <meshPhysicalMaterial
          color="#2a2a2a"
          metalness={0.9}
          roughness={0.15}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          envMapIntensity={1.2}
        />
      </Box>

      {/* Touch screen display */}
      <RoundedBox args={[0.42, 0.65, 0.05]} position={[0, 1.0, 0.21]} radius={0.02}>
        <meshPhysicalMaterial
          ref={screenRef}
          color={isActive ? '#3b82f6' : '#1a1a2e'}
          emissive={isActive ? '#3b82f6' : '#1a1a2e'}
          emissiveIntensity={0.5}
          metalness={0.2}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* Screen border/frame */}
      <RoundedBox args={[0.46, 0.69, 0.04]} position={[0, 1.0, 0.20]} radius={0.02}>
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.95}
          roughness={0.1}
          clearcoat={1}
        />
      </RoundedBox>

      {/* LED indicator strip */}
      <RoundedBox args={[0.4, 0.02, 0.03]} position={[0, 0.15, 0.21]} radius={0.005}>
        <meshPhysicalMaterial
          color={isActive ? '#10b981' : '#374151'}
          emissive={isActive ? '#10b981' : '#000000'}
          emissiveIntensity={isActive ? 1.5 : 0}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Glow effect when active */}
      {isActive && (
        <pointLight position={[0, 1.0, 0.3]} color="#3b82f6" intensity={1.2} distance={2} decay={2} />
      )}
    </group>
  );
};

// Interactive Hologram Display
const HologramDisplay = ({ position, onClick, isActive }) => {
  const holoRef = useRef();

  useFrame((state) => {
    if (holoRef.current && isActive) {
      holoRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      holoRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>

      {/* Hologram pedestal */}
      <Cylinder args={[0.4, 0.45, 0.12]} position={[0, 0.06, 0]}>
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.95}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.3}
        />
      </Cylinder>

      {/* Hologram projector ring */}
      <group position={[0, 0.15, 0]}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Sphere key={i} args={[0.02, 16, 16]} position={[
            Math.cos((i / 8) * Math.PI * 2) * 0.38,
            0,
            Math.sin((i / 8) * Math.PI * 2) * 0.38
          ]}>
            <meshPhysicalMaterial
              color={isActive ? '#00ff9d' : '#1a1a1a'}
              emissive={isActive ? '#00ff9d' : '#000000'}
              emissiveIntensity={isActive ? 2 : 0}
              metalness={0.9}
              roughness={0.1}
            />
          </Sphere>
        ))}
      </group>

      {/* Hologram content */}
      {isActive && (
        <group ref={holoRef} position={[0, 0.8, 0]}>
          {/* Rotating cube */}
          <Box args={[0.3, 0.3, 0.3]}>
            <meshPhysicalMaterial
              color="#00ff9d"
              emissive="#00ff9d"
              emissiveIntensity={0.8}
              metalness={0.2}
              roughness={0.3}
              transparent
              opacity={0.6}
              wireframe
            />
          </Box>

          {/* Outer ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.4, 0.02, 16, 32]} />
            <meshPhysicalMaterial
              color="#00ff9d"
              emissive="#00ff9d"
              emissiveIntensity={1}
              metalness={0.5}
              roughness={0.2}
              transparent
              opacity={0.7}
            />
          </mesh>

          {/* Glow light */}
          <pointLight position={[0, 0, 0]} color="#00ff9d" intensity={2} distance={2} decay={2} />
        </group>
      )}

      {/* Info panel */}
      {isActive && (
        <group position={[0, 1.4, 0]}>
          <RoundedBox args={[1, 0.35, 0.05]} radius={0.02}>
            <meshPhysicalMaterial
              color="#0a0a0a"
              emissive="#00ff9d"
              emissiveIntensity={0.6}
              metalness={0.9}
              roughness={0.15}
            />
          </RoundedBox>
        </group>
      )}
    </group>
  );
};

// Coffee/Meeting Station
const MeetingStation = ({ position, onClick, isActive }) => {
  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>

      {/* Table */}
      <RoundedBox args={[0.8, 0.05, 0.8]} position={[0, 0.6, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#2a2a2a"
          metalness={0.3}
          roughness={0.4}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* Table legs */}
      {[[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].map((pos, i) => (
        <Cylinder key={i} args={[0.03, 0.03, 0.6]} position={[pos[0], 0.3, pos[1]]}>
          <meshPhysicalMaterial
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
            clearcoat={1}
          />
        </Cylinder>
      ))}

      {/* Coffee cups */}
      <group position={[-0.2, 0.63, 0]}>
        <Cylinder args={[0.04, 0.035, 0.08]} position={[0, 0.04, 0]}>
          <meshPhysicalMaterial
            color="#f5f5f5"
            metalness={0.1}
            roughness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Cylinder>
        {/* Coffee */}
        <Cylinder args={[0.038, 0.033, 0.06]} position={[0, 0.05, 0]}>
          <meshPhysicalMaterial
            color="#3e2723"
            metalness={0.1}
            roughness={0.6}
          />
        </Cylinder>
      </group>

      {/* Tablet on table */}
      <RoundedBox args={[0.25, 0.01, 0.35]} position={[0.15, 0.64, 0.1]} rotation={[-0.1, 0.3, 0]} radius={0.01}>
        <meshPhysicalMaterial
          color={isActive ? '#3b82f6' : '#0a0a0a'}
          emissive={isActive ? '#3b82f6' : '#000000'}
          emissiveIntensity={isActive ? 0.8 : 0}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
        />
      </RoundedBox>

    </group>
  );
};

// Modern Chair for booth
const ModernChair = ({ position, rotation }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Seat */}
      <RoundedBox args={[0.45, 0.08, 0.45]} position={[0, 0.45, 0]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.1}
          roughness={0.4}
          clearcoat={0.5}
        />
      </RoundedBox>
      {/* Backrest */}
      <RoundedBox args={[0.45, 0.5, 0.08]} position={[0, 0.7, -0.18]} radius={0.02} smoothness={4}>
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.1}
          roughness={0.4}
          clearcoat={0.5}
        />
      </RoundedBox>
      {/* Chrome legs */}
      {[[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].map((pos, i) => (
        <Cylinder key={i} args={[0.02, 0.02, 0.45]} position={[pos[0], 0.225, pos[1]]}>
          <meshPhysicalMaterial
            color="#c0c0c0"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
          />
        </Cylinder>
      ))}
    </group>
  );
};

// Realistic Exhibition Spotlight
const ExhibitionSpotlight = ({ position }) => {
  return (
    <group position={position}>
      {/* Spotlight housing */}
      <Cylinder args={[0.15, 0.12, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.2}
          clearcoat={0.8}
        />
      </Cylinder>
      {/* Light cone */}
      <Cone args={[0.1, 0.15, 16]} position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#ffeb3b"
          emissive="#ffeb3b"
          emissiveIntensity={0.5}
          metalness={0}
          roughness={0.3}
          transparent
          opacity={0.3}
        />
      </Cone>
      {/* Mounting bracket */}
      <Cylinder args={[0.04, 0.04, 0.2]} position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshPhysicalMaterial
          color="#2a2a2a"
          metalness={0.8}
          roughness={0.3}
        />
      </Cylinder>
    </group>
  );
};

// Velvet Rope Barrier
const VelvetRopeBarrier = ({ position, rotation }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Post 1 */}
      <group position={[-0.8, 0, 0]}>
        <Cylinder args={[0.08, 0.08, 1]} position={[0, 0.5, 0]}>
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.9}
            roughness={0.2}
            clearcoat={1}
          />
        </Cylinder>
        <Sphere args={[0.1, 32, 32]} position={[0, 1.05, 0]}>
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.95}
            roughness={0.1}
            clearcoat={1}
          />
        </Sphere>
      </group>

      {/* Post 2 */}
      <group position={[0.8, 0, 0]}>
        <Cylinder args={[0.08, 0.08, 1]} position={[0, 0.5, 0]}>
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.9}
            roughness={0.2}
            clearcoat={1}
          />
        </Cylinder>
        <Sphere args={[0.1, 32, 32]} position={[0, 1.05, 0]}>
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.95}
            roughness={0.1}
            clearcoat={1}
          />
        </Sphere>
      </group>

      {/* Velvet rope */}
      <Cylinder args={[0.03, 0.03, 1.6]} position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshPhysicalMaterial
          color="#8B0000"
          roughness={0.9}
          metalness={0}
          sheen={0.5}
          sheenRoughness={0.8}
          sheenColor="#ff0000"
        />
      </Cylinder>
    </group>
  );
};

// Display Podium
const DisplayPodium = ({ position, onClick, isActive }) => {
  return (
    <group position={position} onClick={onClick} onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}>
      {/* Podium base */}
      <Cylinder args={[0.4, 0.5, 0.15]} position={[0, 0.075, 0]}>
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.4}
          clearcoat={0.7}
        />
      </Cylinder>

      {/* Podium column */}
      <Cylinder args={[0.25, 0.3, 0.9]} position={[0, 0.6, 0]}>
        <meshPhysicalMaterial
          color="#2a2a2a"
          metalness={0.4}
          roughness={0.3}
          clearcoat={0.8}
        />
      </Cylinder>

      {/* Display top */}
      <Cylinder args={[0.45, 0.4, 0.1]} position={[0, 1.1, 0]}>
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={0.95}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </Cylinder>

      {/* Glass display dome */}
      <Sphere args={[0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} position={[0, 1.15, 0]}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          transmission={0.95}
          transparent
          opacity={0.3}
          thickness={0.5}
          clearcoat={1}
        />
      </Sphere>

      {/* LED ring light */}
      {isActive && (
        <>
          <pointLight position={[0, 1.15, 0]} color="#3b82f6" intensity={2} distance={2} decay={2} />
          <Sphere args={[0.32, 32, 32]} position={[0, 1.15, 0]}>
            <meshPhysicalMaterial
              color="#3b82f6"
              emissive="#3b82f6"
              emissiveIntensity={0.5}
              transparent
              opacity={0.1}
            />
          </Sphere>
        </>
      )}
    </group>
  );
};

// Dubai Expo Quality Booth Structure
const CompactBooth = ({ activeElement, onElementClick, scale = 1 }) => {
  const boothRef = useRef();

  return (
    <group ref={boothRef} scale={scale}>
      {/* Premium red carpet floor */}
      <Box args={[4.5, 0.08, 4]} position={[0, -0.04, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#000"
          roughness={0.95}
          metalness={0}
          clearcoat={0}
          envMapIntensity={0.2}
          normalScale={[0.5, 0.5]}
        />
      </Box>

      {/* Carpet border - gold trim */}
      <Box args={[4.6, 0.09, 0.08]} position={[0, -0.035, -2.04]} receiveShadow>
        <meshPhysicalMaterial
          color="#D4AF37"
          roughness={0.3}
          metalness={0.8}
          clearcoat={0.7}
          envMapIntensity={1.5}
        />
      </Box>
      <Box args={[4.6, 0.09, 0.08]} position={[0, -0.035, 2.04]} receiveShadow>
        <meshPhysicalMaterial
          color="#D4AF37"
          roughness={0.3}
          metalness={0.8}
          clearcoat={0.7}
          envMapIntensity={1.5}
        />
      </Box>
      <Box args={[0.08, 0.09, 4]} position={[-2.29, -0.035, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#D4AF37"
          roughness={0.3}
          metalness={0.8}
          clearcoat={0.7}
          envMapIntensity={1.5}
        />
      </Box>
      <Box args={[0.08, 0.09, 4]} position={[2.29, -0.035, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#D4AF37"
          roughness={0.3}
          metalness={0.8}
          clearcoat={0.7}
          envMapIntensity={1.5}
        />
      </Box>

      {/* Back wall with enhanced fabric texture and subtle sheen */}
      <Box args={[4.5, 2.8, 0.1]} position={[0, 1.4, -2]} receiveShadow>
        <meshPhysicalMaterial
          color="#f5f5f5"
          metalness={0.02}
          roughness={0.85}
          clearcoat={0.05}
          clearcoatRoughness={0.4}
          envMapIntensity={0.4}
          sheen={0.3}
          sheenRoughness={0.8}
          sheenColor="#ffffff"
        />
      </Box>

      {/* Brushed aluminum frame trim on back wall */}
      <Box args={[4.5, 0.05, 0.12]} position={[0, 2.78, -2]}>
        <meshPhysicalMaterial
          color="#b0b0b0"
          metalness={0.95}
          roughness={0.2}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          envMapIntensity={1.2}
        />
      </Box>
      <Box args={[4.5, 0.05, 0.12]} position={[0, 0.02, -2]}>
        <meshPhysicalMaterial
          color="#b0b0b0"
          metalness={0.95}
          roughness={0.2}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          envMapIntensity={1.2}
        />
      </Box>

      {/* Side walls with premium matte finish */}
      <Box args={[0.1, 2.8, 4]} position={[-2.25, 1.4, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#f0f0f0"
          metalness={0}
          roughness={0.85}
          clearcoat={0.05}
          envMapIntensity={0.4}
        />
      </Box>
      <Box args={[0.1, 2.8, 4]} position={[2.25, 1.4, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#f0f0f0"
          metalness={0}
          roughness={0.85}
          clearcoat={0.05}
          envMapIntensity={0.4}
        />
      </Box>

      {/* Ceiling with smooth painted finish */}
      <Box args={[4.5, 0.05, 4]} position={[0, 2.82, 0]}>
        <meshPhysicalMaterial
          color="#f5f5f5"
          metalness={0}
          roughness={0.7}
          clearcoat={0.1}
        />
      </Box>

      {/* LED light strips on ceiling - stable glow */}
      <RoundedBox args={[3.5, 0.04, 0.15]} position={[0, 2.79, -0.8]} radius={0.02}>
        <meshPhysicalMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={1.2}
          metalness={0.1}
          roughness={0.3}
          clearcoat={0.5}
        />
      </RoundedBox>
      <RoundedBox args={[3.5, 0.04, 0.15]} position={[0, 2.79, 0.8]} radius={0.02}>
        <meshPhysicalMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={1.2}
          metalness={0.1}
          roughness={0.3}
          clearcoat={0.5}
        />
      </RoundedBox>

      {/* Company Logo/Branding with metallic letters */}
      <Text
        position={[0, 2.4, -1.94]}
        fontSize={0.25}
        color="#1a1a1a"
        anchorX="center"
        fontWeight={700}
        outlineWidth={0.01}
        outlineColor="#3b82f6"
      >
        EXPO BOOTH
      </Text>

      {/* LED Panels on back wall */}
      <LEDPanel
        position={[-1.1, 1.5, -1.9]}
        title="ABOUT US"
        info={['Industry Leaders', 'Global Presence', '20+ Years Experience', 'Award Winning']}
        isActive={activeElement === 'aboutPanel'}
        onClick={() => onElementClick('aboutPanel')}
        color="#3b82f6"
      />

      <LEDPanel
        position={[1.1, 1.5, -1.9]}
        title="SERVICES"
        info={['Business Consulting', 'Digital Solutions', 'Market Analysis', '24/7 Support']}
        isActive={activeElement === 'servicesPanel'}
        onClick={() => onElementClick('servicesPanel')}
        color="#8b5cf6"
      />

      {/* Large LED Screen on left wall */}
      <TVScreen
        position={[-2.15, 1.4, 0]}
        rotation={[0, Math.PI / 2, 0]}
        onClick={() => onElementClick('tvScreen')}
        isActive={activeElement === 'tvScreen'}
      />

      {/* Premium Display Table */}
      <DisplayTable
        position={[-0.9, 0, 0.3]}
        onClick={() => onElementClick('displayTable')}
        isActive={activeElement === 'displayTable'}
      />

      {/* Modern Brochure Stand */}
      <BrochureStand
        position={[0.9, 0, 0.6]}
        onClick={() => onElementClick('brochureStand')}
        isActive={activeElement === 'brochureStand'}
      />

      {/* Premium Reception Counter with glass top */}
      <group position={[0, 0, 1.5]}>
        {/* Main counter body - refined finish */}
        <RoundedBox args={[2.2, 0.95, 0.65]} position={[0, 0.475, 0]} radius={0.03} smoothness={4}>
          <meshPhysicalMaterial
            color="#1a1a1a"
            metalness={0.7}
            roughness={0.35}
            clearcoat={0.9}
            clearcoatRoughness={0.25}
            envMapIntensity={1.1}
          />
        </RoundedBox>
        {/* Glass counter top with proper transmission */}
        <RoundedBox args={[2.3, 0.06, 0.75]} position={[0, 0.97, 0]} radius={0.02} smoothness={4}>
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0}
            roughness={0.03}
            transmission={0.9}
            thickness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.02}
            ior={1.5}
            reflectivity={0.5}
            envMapIntensity={0.9}
          />
        </RoundedBox>
        {/* LED strip under counter - stable glow */}
        <RoundedBox args={[2.1, 0.03, 0.6]} position={[0, 0.02, 0]} radius={0.01}>
          <meshPhysicalMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={1.0}
            metalness={0.4}
            roughness={0.4}
            clearcoat={0.6}
          />
        </RoundedBox>
        <pointLight position={[0, 0.08, 0]} color="#3b82f6" intensity={1.0} distance={2.2} decay={2} />
      </group>

      {/* Modern office chairs */}
      <ModernChair position={[-0.6, 0, 1.2]} rotation={[0, 0, 0]} />
      <ModernChair position={[0.6, 0, 1.2]} rotation={[0, 0, 0]} />

      {/* Premium indoor plants */}
      <Float speed={1.2} rotationIntensity={0.03} floatIntensity={0.08}>
        <group position={[-1.8, 0, -1.5]}>
          {/* Ceramic pot */}
          <Cylinder args={[0.18, 0.22, 0.4]} position={[0, 0.2, 0]}>
            <meshPhysicalMaterial
              color="#e8e8e8"
              metalness={0.1}
              roughness={0.3}
              clearcoat={1}
              clearcoatRoughness={0.2}
            />
          </Cylinder>
          {/* Realistic leaves */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i / 6) * Math.PI * 2;
            return (
              <Box key={i} args={[0.12, 0.5, 0.03]} position={[Math.cos(angle) * 0.15, 0.55, Math.sin(angle) * 0.15]} rotation={[0, angle, 0.4]}>
                <meshPhysicalMaterial color="#2d5016" roughness={0.6} metalness={0.05} clearcoat={0.3} />
              </Box>
            );
          })}
        </group>
      </Float>

      <Float speed={1.2} rotationIntensity={0.03} floatIntensity={0.08}>
        <group position={[1.8, 0, -1.5]}>
          {/* Ceramic pot */}
          <Cylinder args={[0.18, 0.22, 0.4]} position={[0, 0.2, 0]}>
            <meshPhysicalMaterial
              color="#e8e8e8"
              metalness={0.1}
              roughness={0.3}
              clearcoat={1}
              clearcoatRoughness={0.2}
            />
          </Cylinder>
          {/* Realistic leaves */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i / 6) * Math.PI * 2;
            return (
              <Box key={i} args={[0.12, 0.5, 0.03]} position={[Math.cos(angle) * 0.15, 0.55, Math.sin(angle) * 0.15]} rotation={[0, angle, 0.4]}>
                <meshPhysicalMaterial color="#2d5016" roughness={0.6} metalness={0.05} clearcoat={0.3} />
              </Box>
            );
          })}
        </group>
      </Float>

      {/* Floor accent lighting - static, no flicker */}
      <Cylinder args={[0.08, 0.08, 0.03]} position={[-1.5, 0.01, 1]} rotation={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.8}
          metalness={0.7}
          roughness={0.25}
          clearcoat={0.8}
        />
      </Cylinder>
      <pointLight position={[-1.5, 0.08, 1]} color="#3b82f6" intensity={0.8} distance={1.8} decay={2} />

      <Cylinder args={[0.08, 0.08, 0.03]} position={[1.5, 0.01, 1]} rotation={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={1.8}
          metalness={0.7}
          roughness={0.25}
          clearcoat={0.8}
        />
      </Cylinder>
      <pointLight position={[1.5, 0.08, 1]} color="#8b5cf6" intensity={0.8} distance={1.8} decay={2} />

      {/* Interactive Elements */}
      <HologramDisplay
        position={[0, 0, -0.5]}
        onClick={() => onElementClick('hologramDisplay')}
        isActive={activeElement === 'hologramDisplay'}
      />

      <MeetingStation
        position={[0.9, 0, -1.3]}
        onClick={() => onElementClick('meetingStation')}
        isActive={activeElement === 'meetingStation'}
      />

      <InfoKiosk
        position={[-1.3, 0, 0.2]}
        onClick={() => onElementClick('infoKiosk')}
        isActive={activeElement === 'infoKiosk'}
      />

      {/* Decorative Exhibition Elements */}
      <DisplayPodium
        position={[-1.5, 0, -1.2]}
        onClick={() => onElementClick('displayPodium')}
        isActive={activeElement === 'displayPodium'}
      />

      {/* Velvet rope barriers at entrance */}
      <VelvetRopeBarrier position={[-1.2, 0, 2]} rotation={[0, 0, 0]} />
      <VelvetRopeBarrier position={[1.2, 0, 2]} rotation={[0, 0, 0]} />

      {/* Exhibition spotlights on ceiling */}
      <ExhibitionSpotlight position={[-1.2, 2.7, -0.5]} />
      <ExhibitionSpotlight position={[1.2, 2.7, -0.5]} />
      <ExhibitionSpotlight position={[0, 2.7, 0.5]} />

      {/* Professional Lighting Setup - reduced intensity to prevent flicker */}
      <spotLight
        position={[-1.5, 2.6, -1]}
        angle={0.35}
        penumbra={0.6}
        intensity={0}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[1.5, 2.6, -1]}
        angle={0.35}
        penumbra={0.6}
        intensity={0}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[0, 2.6, 0]}
        angle={0.5}
        penumbra={0.7}
        intensity={0}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0001}
      />
    </group>
  );
};

// Camera Controller with smooth cinematic transitions
const CameraController = ({ isBoothZoomed, activeElement }) => {
  const { camera } = useThree();
  const hasAnimatedRef = useRef(false);

  // Initial zoom-in entrance animation
  useEffect(() => {
    if (!hasAnimatedRef.current) {
      hasAnimatedRef.current = true;

      // Start from far away and zoom in dramatically
      camera.position.set(-3, 4, 15);
      camera.fov = 75;
      camera.updateProjectionMatrix();

      // Smooth entrance animation
      gsap.to(camera.position, {
        x: -1,
        y: 2.5,
        z: 7,
        duration: 3.5,
        ease: 'power3.out',
        onUpdate: () => camera.lookAt(0, 1, 0)
      });

      gsap.to(camera, {
        fov: 60,
        duration: 3.5,
        ease: 'power3.out',
        onUpdate: () => camera.updateProjectionMatrix()
      });
    }
  }, [camera]);

  useEffect(() => {
    // Define smooth easing curves for professional feel
    const smoothEase = 'power3.inOut';
    const duration = 2.2;

    // Element-specific camera positions for focused views
    const elementPositions = {
      hologramDisplay: { x: 0.2, y: 1.5, z: 3.8, lookAt: [0, 1, -0.5] },
      meetingStation: { x: 1.5, y: 1.6, z: 3.5, lookAt: [0.9, 0.8, -1.3] },
      infoKiosk: { x: -1.8, y: 1.4, z: 3.2, lookAt: [-1.3, 0.9, 0.2] },
      displayPodium: { x: -2, y: 1.5, z: 3, lookAt: [-1.5, 1, -1.2] },
      ledPanel1: { x: -1.2, y: 1.8, z: 3.5, lookAt: [-1.1, 1.5, -1.9] },
      ledPanel2: { x: 1.2, y: 1.8, z: 3.5, lookAt: [1.1, 1.5, -1.9] },
      tvScreen: { x: -1.8, y: 1.5, z: 3.2, lookAt: [-1.95, 1.3, 0] },
      displayTable: { x: 0.3, y: 1.3, z: 3.8, lookAt: [-0.5, 0.6, -0.8] },
      brochureStand: { x: 1.5, y: 1.4, z: 3.5, lookAt: [1.2, 0.9, 0] },
      receptionCounter: { x: 0, y: 1.2, z: 4.2, lookAt: [0, 0.5, 1.5] },
    };

    if (isBoothZoomed) {
      // Focused view on specific element or general booth view
      const targetPos = activeElement && elementPositions[activeElement]
        ? elementPositions[activeElement]
        : { x: 0.5, y: 1.8, z: 4.5, lookAt: [0, 1.2, 0] };

      // Animate camera position with parallax effect
      gsap.to(camera.position, {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration: duration,
        ease: smoothEase,
        onUpdate: () => {
          camera.lookAt(...targetPos.lookAt);
        }
      });

      // Add subtle FOV zoom for cinematic effect
      gsap.to(camera, {
        fov: 50,
        duration: duration * 5,
        ease: smoothEase,
        onUpdate: () => camera.updateProjectionMatrix()
      });
    } else {
      // Overview position - see full booth with panoramic feel
      gsap.to(camera.position, {
        x: -1,
        y: 2.5,
        z: 7,
        duration: duration,
        ease: smoothEase,
        onUpdate: () => camera.lookAt(0, 1, 0)
      });

      // Reset FOV for wide view
      gsap.to(camera, {
        fov: 60,
        duration: duration * 5,
        ease: smoothEase,
        onUpdate: () => camera.updateProjectionMatrix()
      });
    }
  }, [isBoothZoomed, activeElement, camera]);

  return null;
};

// Element Information Data
const elementInfo = {
  hologramDisplay: {
    title: "Hologram Display",
    icon: "🔮",
    description: "Experience cutting-edge holographic technology with real-time 3D projections. Perfect for product showcases and interactive demonstrations.",
    features: [
      "360° viewing angle",
      "Real-time content updates",
      "Interactive gesture control",
      "4K resolution projection"
    ]
  },
  meetingStation: {
    title: "Meeting Station",
    icon: "☕",
    description: "A comfortable consultation area designed for productive client meetings and discussions in a professional setting.",
    features: [
      "Ergonomic seating",
      "Digital presentation tablet",
      "Privacy-focused design",
      "Refreshment facilities"
    ]
  },
  infoKiosk: {
    title: "Information Kiosk",
    icon: "💻",
    description: "Self-service touchscreen terminal providing instant access to product information, company details, and interactive catalogs.",
    features: [
      "Touch-enabled interface",
      "Multi-language support",
      "QR code generation",
      "Cloud-synced content"
    ]
  },
  ledPanel1: {
    title: "About Us Display",
    icon: "📋",
    description: "High-resolution LED panel showcasing company information, mission statement, and core values with stunning visual clarity.",
    features: [
      "4K LED display",
      "Auto-brightness adjustment",
      "Energy efficient",
      "Remote content management"
    ]
  },
  ledPanel2: {
    title: "Services Display",
    icon: "📋",
    description: "Dynamic LED panel highlighting your service offerings, case studies, and success stories with engaging multimedia content.",
    features: [
      "Dynamic content rotation",
      "Video playback support",
      "Schedule programming",
      "Analytics integration"
    ]
  },
  tvScreen: {
    title: "Digital Screen",
    icon: "📺",
    description: "Premium digital display for presentations, videos, and live demonstrations with crystal-clear image quality.",
    features: [
      "OLED technology",
      "HDR support",
      "Wireless casting",
      "Built-in speakers"
    ]
  },
  displayTable: {
    title: "Product Display",
    icon: "🎁",
    description: "Elegant glass display table featuring your premium products with professional lighting and secure showcasing.",
    features: [
      "Tempered glass surface",
      "LED accent lighting",
      "Lockable compartments",
      "Modular design"
    ]
  },
  brochureStand: {
    title: "Brochure Stand",
    icon: "📄",
    description: "Modern acrylic brochure holder providing easy access to marketing materials, catalogs, and information sheets.",
    features: [
      "Multiple tiers",
      "Clear acrylic design",
      "Easy refill access",
      "Weather resistant"
    ]
  },
  receptionCounter: {
    title: "Reception Counter",
    icon: "🏢",
    description: "Professional reception desk with integrated LED lighting and premium materials for welcoming visitors.",
    features: [
      "Glass top finish",
      "LED strip lighting",
      "Cable management",
      "Storage compartments"
    ]
  },
  displayPodium: {
    title: "Display Podium",
    icon: "🏆",
    description: "Premium exhibition podium with glass dome showcase, perfect for highlighting featured products or awards with dramatic lighting.",
    features: [
      "Glass dome protection",
      "360° visibility",
      "Integrated LED lighting",
      "Adjustable height options"
    ]
  }
};

// Popup Component
const InfoPopup = ({ element, onClose }) => {
  const popupRef = useRef();

  useEffect(() => {
    if (element && popupRef.current) {
      // Animate popup entrance
      gsap.fromTo(popupRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
      );
    }
  }, [element]);

  if (!element || !elementInfo[element]) return null;

  const info = elementInfo[element];

  const handleClose = () => {
    if (popupRef.current) {
      gsap.to(popupRef.current, {
        opacity: 0,
        scale: 0.8,
        y: 50,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: onClose
      });
    } else {
      onClose();
    }
  };

  return (
    <div className="popup-overlay" onClick={handleClose}>
      <div
        ref={popupRef}
        className="popup-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="popup-close" onClick={handleClose}>×</button>
        <div className="popup-header">
          <span className="popup-icon">{info.icon}</span>
          <h2>{info.title}</h2>
        </div>
        <p className="popup-description">{info.description}</p>
        <div className="popup-features">
          <h3>Key Features</h3>
          <ul>
            {info.features.map((feature, index) => (
              <li key={index}>
                <span className="feature-bullet">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Main Component
const Interactive3DBooth = () => {
  const [activeElement, setActiveElement] = useState(null);
  const [isBoothZoomed, setIsBoothZoomed] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasEntered(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleElementClick = (elementName) => {
    // Set booth to zoomed mode and activate element
    setIsBoothZoomed(true);
    setActiveElement(elementName);
  };

  const handleClosePopup = () => {
    setActiveElement(null);
    // Optionally zoom back out
    // setIsBoothZoomed(false);
  };

  const handleBoothClick = () => {
    setIsBoothZoomed(!isBoothZoomed);
  };

  return (
    <div className={`interactive-booth-container ${hasEntered ? 'entered' : ''}`}>
      {/* Full-screen canvas */}
      <div className="canvas-wrapper-fullscreen">
        <Canvas
          shadows
          camera={{ position: [-1, 2.5, 7], fov: 50 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.3,
            outputColorSpace: THREE.SRGBColorSpace
          }}
        >
          {/* Professional expo environment background */}
          <color attach="background" args={['#121212']} />
          <fog attach="fog" args={['#0f0f0f', 12, 30]} />

          {/* Stable ambient lighting - no flicker */}
          <ambientLight intensity={0.6} color="#ffffff" />

          {/* Main key light - reduced intensity for stability */}
          <directionalLight
            position={[10, 12, 8]}
            intensity={1.8}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-15}
            shadow-camera-right={15}
            shadow-camera-top={15}
            shadow-camera-bottom={-15}
            shadow-bias={-0.0002}
            shadow-normalBias={0.02}
          />

          {/* Soft fill lights - stable */}
          <directionalLight position={[-8, 8, 6]} intensity={0.8} color="#e8f4ff" />
          <directionalLight position={[0, 6, -10]} intensity={0.5} color="#fff5e8" />

          {/* Hemisphere for natural ambient - reduced intensity */}
          <hemisphereLight intensity={0.3} color="#ffffff" groundColor="#1a1a1a" />

          <CameraController isBoothZoomed={isBoothZoomed} activeElement={activeElement} />

          <group position={[0, 0, 0]} onClick={handleBoothClick}>
            <CompactBooth
              activeElement={activeElement}
              onElementClick={handleElementClick}
              scale={0.9}
            />
          </group>

          {/* Realistic ground shadow with softer blur */}
          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.35}
            scale={12}
            blur={2.5}
            far={5}
            resolution={1024}
            color="#000000"
          />

          <OrbitControls
            enabled={isBoothZoomed}
            enablePan={false}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={Math.PI / 6}
            minDistance={3.5}
            maxDistance={9}
            target={[0, 1.2, 0]}
            enableDamping
            dampingFactor={0.08}
          />

          {/* Studio environment with subtle reflections */}
          <Environment preset="city" background={false} />
        </Canvas>
      </div>

      {/* Instructions */}
      {!isBoothZoomed && (
        <div className="booth-instructions">
          <p>Click on the booth to enter</p>
        </div>
      )}

      {isBoothZoomed && (
        <button className="back-button-booth" onClick={handleBoothClick}>
          ← Exit Booth
        </button>
      )}

      {/* Info Popup */}
      <InfoPopup element={activeElement} onClose={handleClosePopup} />
    </div>
  );
};

export default Interactive3DBooth;
