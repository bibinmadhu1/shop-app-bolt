import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';

function App() {
  // State to track number of items in cart
  const [cartCount, setCartCount] = useState(3);
  
  // State to track current page (home or shop)
  const [currentPage, setCurrentPage] = useState('home');

  // Function to handle adding items to cart
  const handleAddToCart = (productId: number) => {
    setCartCount(prev => prev + 1);
  };
  // Listen for 'heroAction' custom event from Hero.tsx
  React.useEffect(() => {
    const handleHeroAction = (event: CustomEvent) => {
      if (event.detail === 'Shop') {
        setCurrentPage('shop');
      }
    };

    window.addEventListener('heroAction', handleHeroAction as EventListener);

    return () => {
      window.removeEventListener('heroAction', handleHeroAction as EventListener);
    };
  }, []);
  // Function to handle navigation between pages
  const handleNavigation = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      {/* Header is always visible */}
      <Header cartCount={cartCount} onNavigation={handleNavigation} />
      
      {/* Conditional rendering based on current page */}
      {currentPage === 'home' ? (
        <>
          <Hero />
          <Categories />
          <FeaturedProducts onAddToCart={handleAddToCart} />
          <Newsletter />
        </>
      ) : currentPage === 'shop' ? (
        <ShopPage onAddToCart={handleAddToCart} />
      ) : (
        <>
          <Hero />
          <Categories />
          <FeaturedProducts onAddToCart={handleAddToCart} />
          <Newsletter />
        </>
      )}
      
      {/* Footer is always visible */}
      <Footer />
    </div>
  );
}

export default App;