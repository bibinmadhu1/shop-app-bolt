import React, { useState } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onNavigation: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onNavigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <div className="container header-container">
        <button 
          onClick={() => onNavigation('home')} 
          className="logo"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Style<span>Hub</span>
        </button>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            <li>
              <button 
                onClick={() => { onNavigation('home'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => { onNavigation('shop'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Shop
              </button>
            </li>
            <li>
              <button 
                onClick={() => { onNavigation('categories'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Categories
              </button>
            </li>
            <li>
              <button 
                onClick={() => { onNavigation('new-arrivals'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                New Arrivals
              </button>
            </li>
            <li>
              <button 
                onClick={() => { onNavigation('sale'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Sale
              </button>
            </li>
            <li>
              <button 
                onClick={() => { onNavigation('blog'); setIsMenuOpen(false); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Blog
              </button>
            </li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search..." />
          </div>
          <button className="icon-btn">
            <User size={20} />
          </button>
          <button className="icon-btn">
            <Heart size={20} />
          </button>
          <button className="icon-btn">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button 
            className="icon-btn menu-toggle md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;