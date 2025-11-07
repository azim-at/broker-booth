import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import "../BoothGallery.css";


const mockBooths = [
  {
    id: 1,
    name: 'Modern Executive Booth',
    type: 'Executive',
    size: '10x10',
    thumbnail: 'https://via.placeholder.com/400x300/3b82f6/ffffff?text=Modern+Executive',
    description: 'Sleek design with premium finishes'
  },
  {
    id: 2,
    name: 'Tech Startup Space',
    type: 'Tech',
    size: '10x15',
    thumbnail: 'https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Tech+Startup',
    description: 'Open concept with collaborative areas'
  },
  {
    id: 3,
    name: 'Classic Professional',
    type: 'Professional',
    size: '10x12',
    thumbnail: 'https://via.placeholder.com/400x300/ec4899/ffffff?text=Classic+Pro',
    description: 'Traditional elegance meets function'
  },
  {
    id: 4,
    name: 'Creative Studio',
    type: 'Creative',
    size: '12x12',
    thumbnail: 'https://via.placeholder.com/400x300/f59e0b/ffffff?text=Creative+Studio',
    description: 'Vibrant space for innovative teams'
  },
  {
    id: 5,
    name: 'Minimalist Design',
    type: 'Minimalist',
    size: '10x10',
    thumbnail: 'https://via.placeholder.com/400x300/10b981/ffffff?text=Minimalist',
    description: 'Clean lines and maximum efficiency'
  },
  {
    id: 6,
    name: 'Luxury Suite',
    type: 'Luxury',
    size: '15x15',
    thumbnail: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=Luxury+Suite',
    description: 'Premium materials and finishes'
  }
];

const BoothGallery = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [filteredBooths, setFilteredBooths] = useState(mockBooths);
  const headerRef = useRef(null);
  const filterRef = useRef(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        y: -100,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      });

      // Filter buttons animation
      gsap.from(filterRef.current?.children, {
        y: 50,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.3
      });

      // Gallery cards animation
      gsap.from('.booth-card', {
        scale: 0.8,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        delay: 0.6
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedFilter === 'All') {
      setFilteredBooths(mockBooths);
    } else {
      setFilteredBooths(mockBooths.filter(booth => booth.type === selectedFilter));
    }

    // Animate filtered results
    gsap.from('.booth-card', {
      scale: 0.8,
      opacity: 1,
      duration: 0.4,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }, [selectedFilter]);

  const handleBoothClick = (id) => {
    gsap.to(`.booth-card-${id}`, {
      scale: 1.05,
      duration: 0.2,
      onComplete: () => {
        navigate(`/booth/${id}`);
      }
    });
  };

  const handleBackClick = () => {
    gsap.to('.gallery-container', {
      opacity: 0,
      y: 50,
      duration: 0.5,
      onComplete: () => navigate('/')
    });
  };

  const filters = ['All', 'Executive', 'Tech', 'Professional', 'Creative', 'Minimalist', 'Luxury'];

  return (
    <div className="booth-gallery">
      <button className="back-button" onClick={handleBackClick}>
        ← Back to Home
      </button>

      <div className="gallery-container">
        <header ref={headerRef} className="gallery-header">
          <h1>Explore Our 3D Booths</h1>
          <p>Select a booth to view in interactive 3D</p>
        </header>

        <div ref={filterRef} className="filter-container">
          {filters.map(filter => (
            <button
              key={filter}
              className={`filter-button ${selectedFilter === filter ? 'active' : ''}`}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div ref={galleryRef} className="booth-grid">
          {filteredBooths.map(booth => (
            <div
              key={booth.id}
              className={`booth-card booth-card-${booth.id}`}
              onClick={() => handleBoothClick(booth.id)}
            >
              <div className="booth-image-container">
                <img src={booth.thumbnail} alt={booth.name} className="booth-image" />
                <div className="booth-overlay">
                  <span className="view-3d-label">View in 3D</span>
                </div>
              </div>
              <div className="booth-info">
                <div className="booth-header">
                  <h3>{booth.name}</h3>
                  <span className="booth-size">{booth.size}</span>
                </div>
                <p className="booth-type">{booth.type}</p>
                <p className="booth-description">{booth.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredBooths.length === 0 && (
          <div className="no-results">
            <p>No booths found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BoothGallery;
