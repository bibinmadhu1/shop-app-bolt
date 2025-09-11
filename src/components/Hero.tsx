import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Elevate Your Style with Our New Collection</h1>
          <p>Discover the latest trends and exclusive pieces that will transform your wardrobe and boost your confidence.</p>
            <button
            className="btn"
            onClick={() => {
              if (typeof window !== 'undefined' && window.dispatchEvent) {
              window.dispatchEvent(new CustomEvent('heroAction', { detail: 'Shop' }));
              }
            }}
            >
            Shop Now
            </button>
        </div>
      </div>
      <div className="hero-image">
        <svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <path d="M455.5,321.5c-30-10.44-49-29-71-29c-44.86,48.68-119.87,46.73-179,39c-59.13-7.73-128.67-29.89-134-89c-3.32-36.82,27.18-62.16,53-81c40.71-29.67,90.79-46.21,140-56c80.13-15.95,169.33-2.48,223,59c37.32,42.59,37.49,105.71,11,157C480.5,313.5,469.5,325.5,455.5,321.5Z" fill="#4f46e5" opacity="0.2"></path>
          <path d="M430.5,246.5c-28-31.71-75.94-41.07-116-44c-49.46-3.59-101.63,3.84-144,28c-33.48,19.11-60.56,50.28-61,88c-0.31,26.32,16.89,48.57,36,66c33.59,30.51,79.24,44.76,125,49c58.16,5.41,121.9-8.11,163-46c25.13-23.26,39.25-56.76,37-91C429.5,278.5,443.5,263.5,430.5,246.5Z" fill="#ff3e6c" opacity="0.2"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;