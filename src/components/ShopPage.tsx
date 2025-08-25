import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List, ChevronDown, Star, Heart, ShoppingBag } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  colors: string[];
  rating: number;
  reviews: number;
  isNew?: boolean;
  isSale?: boolean;
}

interface ShopPageProps {
  onAddToCart: (productId: number) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const products: Product[] = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'electronics',
      colors: ['black', 'white', 'blue'],
      rating: 4.8,
      reviews: 124,
      isSale: true
    },
    {
      id: 2,
      name: 'Designer Leather Handbag',
      price: 159.99,
      originalPrice: 199.99,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'accessories',
      colors: ['brown', 'black', 'tan'],
      rating: 4.6,
      reviews: 89,
      isSale: true
    },
    {
      id: 3,
      name: 'Smart Fitness Watch',
      price: 299.99,
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'electronics',
      colors: ['black', 'silver', 'rose-gold'],
      rating: 4.9,
      reviews: 256,
      isNew: true
    },
    {
      id: 4,
      name: 'Minimalist Sneakers',
      price: 89.99,
      originalPrice: 129.99,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'footwear',
      colors: ['white', 'black', 'gray'],
      rating: 4.5,
      reviews: 178,
      isSale: true
    },
    {
      id: 5,
      name: 'Classic Denim Jacket',
      price: 79.99,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'clothing',
      colors: ['blue', 'black', 'light-blue'],
      rating: 4.4,
      reviews: 92,
    },
    {
      id: 6,
      name: 'Wireless Bluetooth Speaker',
      price: 49.99,
      originalPrice: 69.99,
      image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'electronics',
      colors: ['black', 'red', 'blue'],
      rating: 4.3,
      reviews: 145,
      isSale: true
    },
    {
      id: 7,
      name: 'Elegant Wrist Watch',
      price: 249.99,
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'accessories',
      colors: ['gold', 'silver', 'black'],
      rating: 4.7,
      reviews: 67,
      isNew: true
    },
    {
      id: 8,
      name: 'Comfortable Running Shoes',
      price: 119.99,
      image: 'https://images.pexels.com/photos/2048548/pexels-photo-2048548.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'footwear',
      colors: ['black', 'white', 'red'],
      rating: 4.6,
      reviews: 203,
    },
    {
      id: 9,
      name: 'Stylish Sunglasses',
      price: 39.99,
      originalPrice: 59.99,
      image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'accessories',
      colors: ['black', 'brown', 'gold'],
      rating: 4.2,
      reviews: 156,
      isSale: true
    },
    {
      id: 10,
      name: 'Cotton T-Shirt',
      price: 24.99,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'clothing',
      colors: ['white', 'black', 'gray', 'navy'],
      rating: 4.1,
      reviews: 89,
    },
    {
      id: 11,
      name: 'Laptop Backpack',
      price: 69.99,
      image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'accessories',
      colors: ['black', 'gray', 'navy'],
      rating: 4.5,
      reviews: 134,
      isNew: true
    },
    {
      id: 12,
      name: 'Wireless Mouse',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      category: 'electronics',
      colors: ['black', 'white', 'silver'],
      rating: 4.4,
      reviews: 78,
      isSale: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'clothing', name: 'Clothing', count: products.filter(p => p.category === 'clothing').length },
    { id: 'footwear', name: 'Footwear', count: products.filter(p => p.category === 'footwear').length },
    { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length },
    { id: 'electronics', name: 'Electronics', count: products.filter(p => p.category === 'electronics').length },
  ];

  const colors = [
    { name: 'Black', value: 'black', hex: '#000000' },
    { name: 'White', value: 'white', hex: '#FFFFFF' },
    { name: 'Gray', value: 'gray', hex: '#808080' },
    { name: 'Blue', value: 'blue', hex: '#0066CC' },
    { name: 'Red', value: 'red', hex: '#CC0000' },
    { name: 'Brown', value: 'brown', hex: '#8B4513' },
    { name: 'Gold', value: 'gold', hex: '#FFD700' },
    { name: 'Silver', value: 'silver', hex: '#C0C0C0' },
  ];

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesColors = selectedColors.length === 0 || selectedColors.some(color => product.colors.includes(color));
      const matchesSearch = searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesPrice && matchesColors && matchesSearch;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // Keep original order for 'featured'
        break;
    }

    return filtered;
  }, [selectedCategory, priceRange, selectedColors, searchQuery, sortBy]);

  const productsPerPage = 9;
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  const handleColorToggle = (colorValue: string) => {
    setSelectedColors(prev => 
      prev.includes(colorValue) 
        ? prev.filter(c => c !== colorValue)
        : [...prev, colorValue]
    );
  };

  const handleAddToCart = (productId: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const originalText = button.textContent;
    
    button.textContent = 'Added!';
    button.style.background = 'var(--success)';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 2000);
    
    onAddToCart(productId);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="shop-page">
      {/* Header */}
      <div className="shop-header">
        <div className="container">
          <div className="shop-header-content">
            <div className="shop-title-section">
              <h1>Shop</h1>
              <p>Discover our complete collection of premium products</p>
            </div>
            <div className="shop-search">
              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-content">
          {/* Sidebar Filters */}
          <aside className={`shop-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="sidebar-header">
              <h3>Filters</h3>
              <button 
                className="filter-toggle mobile-only"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={20} />
              </button>
            </div>

            {/* Categories */}
            <div className="filter-section">
              <h4>Categories</h4>
              <div className="category-list">
                {categories.map(category => (
                  <label key={category.id} className="category-item">
                    <input
                      type="radio"
                      name="category"
                      value={category.id}
                      checked={selectedCategory === category.id}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    />
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">({category.count})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-range">
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="price-slider"
                />
              </div>
            </div>

            {/* Colors */}
            <div className="filter-section">
              <h4>Colors</h4>
              <div className="color-options">
                {colors.map(color => (
                  <label key={color.value} className="color-option">
                    <input
                      type="checkbox"
                      checked={selectedColors.includes(color.value)}
                      onChange={() => handleColorToggle(color.value)}
                    />
                    <span 
                      className="color-swatch"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    ></span>
                    <span className="color-name">{color.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="shop-main">
            {/* Toolbar */}
            <div className="shop-toolbar">
              <div className="toolbar-left">
                <button 
                  className="filter-toggle desktop-hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter size={20} />
                  Filters
                </button>
                <span className="results-count">
                  Showing {startIndex + 1}-{Math.min(startIndex + productsPerPage, filteredProducts.length)} of {filteredProducts.length} products
                </span>
              </div>
              
              <div className="toolbar-right">
                <div className="view-toggle">
                  <button
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List size={18} />
                  </button>
                </div>
                
                <div className="sort-dropdown">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`products-container ${viewMode}`}>
              {currentProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {product.isNew && <span className="product-badge new">New</span>}
                    {product.isSale && <span className="product-badge sale">Sale</span>}
                    <div className="product-actions">
                      <button className="action-btn">
                        <Heart size={18} />
                      </button>
                      <button 
                        className="action-btn add-to-cart"
                        onClick={(e) => handleAddToCart(product.id, e)}
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-rating">
                      <div className="stars">
                        {renderStars(product.rating)}
                      </div>
                      <span className="rating-text">({product.reviews})</span>
                    </div>
                    <div className="product-colors">
                      {product.colors.slice(0, 4).map(color => (
                        <span
                          key={color}
                          className="color-dot"
                          style={{ backgroundColor: colors.find(c => c.value === color)?.hex }}
                        ></span>
                      ))}
                      {product.colors.length > 4 && (
                        <span className="color-more">+{product.colors.length - 4}</span>
                      )}
                    </div>
                    <div className="product-price">
                      <span className="current-price">${product.price}</span>
                      {product.originalPrice && (
                        <span className="original-price">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  className="page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;