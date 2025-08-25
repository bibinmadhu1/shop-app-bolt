import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';

function App() {
  const [cartCount, setCartCount] = useState(3);
  const [currentPage, setCurrentPage] = useState('home');

  const handleAddToCart = (productId: number) => {
    setCartCount(prev => prev + 1);
  };

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      <Header cartCount={cartCount} onNavigation={handleNavigation} />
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
      <Footer />
    </div>
  );
}

export default App;