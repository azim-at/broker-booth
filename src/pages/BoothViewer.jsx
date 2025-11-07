import React, { useEffect, useRef, useState, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Sky } from '@react-three/drei';
import gsap from 'gsap';
import BoothModel from '../components/BoothModel';
import '../BoothViewer.css';

const BoothViewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('free');
  const [showInfo, setShowInfo] = useState(false);
  const viewerRef = useRef(null);
  const controlsRef = useRef(null);

  // Mock booth data
  const boothData = {
    id,
    name: 'Modern Executive Booth',
    type: 'Executive',
    size: '10x10',
    features: [
      'Premium hardwood flooring',
      'LED accent lighting',
      'Glass partition walls',
      'Ergonomic furniture',
      'Built-in storage solutions',
      'Modern HVAC system'
    ],
    specifications: {
      'Area': '100 sq ft',
      'Height': '10 ft',
      'Capacity': '4-6 people',
      'Power Outlets': '8',
      'Network Ports': '4'
    }
  };

  useEffect(() => {
    // Entrance animation
    if (viewerRef.current) {
      gsap.from(viewerRef.current, {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
      });
    }

    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  const handleViewChange = (view) => {
    setActiveView(view);
    
    // Animate camera position based on view
    if (controlsRef.current) {
      const camera = controlsRef.current.object;
      const target = controlsRef.current.target;

      let newPosition, newTarget;

      switch(view) {
        case 'front':
          newPosition = { x: 0, y: 2, z: 8 };
          newTarget = { x: 0, y: 1, z: 0 };
          break;
        case 'top':
          newPosition = { x: 0, y: 10, z: 0.1 };
          newTarget = { x: 0, y: 0, z: 0 };
          break;
        case 'side':
          newPosition = { x: 8, y: 2, z: 0 };
          newTarget = { x: 0, y: 1, z: 0 };
          break;
        default:
          newPosition = { x: 5, y: 3, z: 5 };
          newTarget = { x: 0, y: 0, z: 0 };
      }

      gsap.to(camera.position, {
        x: newPosition.x,
        y: newPosition.y,
        z: newPosition.z,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          controlsRef.current.update();
        }
      });

      gsap.to(target, {
        x: newTarget.x,
        y: newTarget.y,
        z: newTarget.z,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          controlsRef.current.update();
        }
      });
    }
  };

  const handleBack = () => {
    gsap.to(viewerRef.current, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => navigate('/gallery')
    });
  };

  return (
    <div className="booth-viewer" ref={viewerRef}>
      {/* Navigation Header */}
      <header className="viewer-header">
        <button className="back-btn" onClick={handleBack}>
          ← Gallery
        </button>
        <div className="booth-title">
          <h1>{boothData.name}</h1>
          <span className="booth-badge">{boothData.type}</span>
        </div>
        <button className="info-btn" onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? '✕' : 'ℹ'}
        </button>
      </header>

      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[5, 3, 5]} />
          
          <Suspense fallback={null}>
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight
              position={[10, 10, 5]}
              intensity={1}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[-10, 10, -10]} intensity={0.5} />
            <spotLight
              position={[0, 10, 0]}
              angle={0.3}
              penumbra={1}
              intensity={0.5}
              castShadow
            />

            {/* Environment */}
            <Sky sunPosition={[100, 20, 100]} />
            <Environment preset="city" />

            {/* 3D Booth Model */}
            <BoothModel boothId={id} />

            {/* Ground Shadows */}
            <ContactShadows
              position={[0, -0.01, 0]}
              opacity={0.5}
              scale={20}
              blur={2}
              far={4}
            />

            {/* Controls */}
            <OrbitControls
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={3}
              maxDistance={15}
              maxPolarAngle={Math.PI / 2}
            />
          </Suspense>
        </Canvas>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading 3D Model...</p>
          </div>
        )}
      </div>

      {/* View Controls */}
      <div className="view-controls">
        <button
          className={`view-btn ${activeView === 'free' ? 'active' : ''}`}
          onClick={() => handleViewChange('free')}
        >
          Free View
        </button>
        <button
          className={`view-btn ${activeView === 'front' ? 'active' : ''}`}
          onClick={() => handleViewChange('front')}
        >
          Front
        </button>
        <button
          className={`view-btn ${activeView === 'top' ? 'active' : ''}`}
          onClick={() => handleViewChange('top')}
        >
          Top
        </button>
        <button
          className={`view-btn ${activeView === 'side' ? 'active' : ''}`}
          onClick={() => handleViewChange('side')}
        >
          Side
        </button>
      </div>

      <div className={`info-panel ${showInfo ? 'show' : ''}`}>
        <div className="info-content">
          <h2>Booth Information</h2>
          
          <div className="info-section">
            <h3>Features</h3>
            <ul>
              {boothData.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="info-section">
            <h3>Specifications</h3>
            <div className="specs-grid">
              {Object.entries(boothData.specifications).map(([key, value]) => (
                <div key={key} className="spec-item">
                  <span className="spec-label">{key}:</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="info-section">
            <button className="contact-btn">
              Request Information
            </button>
          </div>
        </div>
      </div>

      <div className="controls-hint">
        <p>Left Click + Drag to Rotate | Scroll to Zoom | Right Click + Drag to Pan</p>
      </div>
    </div>
  );
};

export default BoothViewer;
