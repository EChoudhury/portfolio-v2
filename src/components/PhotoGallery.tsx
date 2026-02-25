import React, { useState, useRef } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'; 
import './PhotoGallery.css';

// 1. Dual-Asset Loading
const thumbModules = import.meta.glob('/src/assets/gallery/thumbnails/*.{png,jpg,jpeg,webp,gif}', { eager: true });
const fullModules = import.meta.glob('/src/assets/gallery/full/*.{png,jpg,jpeg,webp,gif}', { eager: true });

const photos = Object.keys(thumbModules).map((path) => {
  const fileName = path.split('/').pop();
  const fullPath = Object.keys(fullModules).find(p => p.endsWith(fileName!));
  
  return {
    thumb: (thumbModules[path] as any).default,
    full: fullPath ? (fullModules[fullPath] as any).default : (thumbModules[path] as any).default
  };
});

const PhotoGallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((currentIndex + 1) % photos.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((currentIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <div className="gallery-page-container">
      <h2 className="section-label">Gallery</h2>
      <p className="gallery-description-text">
        Explore some of my favorite photos that I've taken on my travels.
      </p>

      <div className="square-grid" ref={galleryRef}>
        {photos.map((photo, i) => (
          <div key={i} className="gallery-square" onClick={() => setCurrentIndex(i)}>
            <img 
              src={photo.thumb} 
              alt={`Gallery thumbnail ${i}`} 
              loading="lazy" 
              decoding="async" 
            />
          </div>
        ))}
      </div>

      {currentIndex !== null && (
        <div className="gallery-modal" onClick={() => setCurrentIndex(null)}>
          <button className="nav-btn prev" onClick={showPrev}>
            <FaChevronLeft />
          </button>
          
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img 
              key={photos[currentIndex].full} 
              src={photos[currentIndex].full} 
              alt="Full view" 
            />
            <div className="photo-counter">
              {currentIndex + 1} / {photos.length}
            </div>
          </div>

          <button className="nav-btn next" onClick={showNext}>
            <FaChevronRight />
          </button>
          
          <button className="close-btn" onClick={() => setCurrentIndex(null)}>
            <FaTimes />
          </button>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;