import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Interactive3DBooth from '../components/Interactive3DBooth';
import '../HomePage.css';

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.3
      })
      .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
      }, '-=0.6')
      .from(ctaRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
      }, '-=0.4');

      // Floating animation for hero
      gsap.to(heroRef.current, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });

      // Feature cards scroll animation
      const featureCards = featuresRef.current?.querySelectorAll('.feature-card');
      if (featureCards) {
        featureCards.forEach((card, index) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            y: 100,
            opacity: 0,
            rotation: 5,
            scale: 0.9,
          });
        });
      }

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = () => {
    gsap.to(window, {
      scrollTo: 0,
      duration: 0.5,
      onComplete: () => navigate('/gallery')
    });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="hero-content">
          <h1 ref={titleRef} className="hero-title">
            Experience Booths in <span className="gradient-text">3D</span>
          </h1>
          <p ref={subtitleRef} className="hero-subtitle">
            Explore interactive 3D broker booths like never before. 
            Navigate, interact, and visualize your perfect space in stunning detail.
          </p>
          <button 
            ref={ctaRef} 
            className="cta-button"
            onClick={handleExploreClick}
          >
            Explore Booths
            <span className="button-arrow">→</span>
          </button>
        </div>
      </section>

      {/* Interactive 3D Booth Section */}
      <section className="booth-section" ref={featuresRef}>
        <h2 className="section-title">Experience Our Interactive Booth</h2>
        <p className="section-subtitle">Click on different sections to explore information</p>
        <Interactive3DBooth />
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Booth Experience?</h2>
          <p>Start exploring our collection of 3D broker booths today</p>
          <button className="cta-button secondary" onClick={handleExploreClick}>
            View Gallery
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
