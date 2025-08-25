import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List, ChevronDown, Star, Heart, ShoppingBag } from 'lucide-react';

// Interface defining the structure of a Product object
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number; // Optional original price for discounted items
  image: string;
  category: string;
  colors: string[]; // Available colors for the product
  rating: number;
  reviews: number;
  isNew?: boolean; // Flag indicating if product is new
  isSale?: boolean; // Flag indicating if product is on sale
}

// Props interface for the ShopPage component
interface ShopPageProps {
  onAddToCart: (productId: number) => void; // Callback function when adding to cart
}

// Main ShopPage component definition
const ShopPage: React.FC<ShopPageProps> = ({ onAddToCart }) => {
  // State for managing filters and UI
  const [selectedCategory, setSelectedCategory] = useState('all'); // Currently selected category
  const [priceRange, setPriceRange] = useState([0, 500]); // Price range filter [min, max]
  const [selectedColors, setSelectedColors] = useState<string[]>([]); // Array of selected colors
  const [sortBy, setSortBy] = useState('featured'); // Current sorting method
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid'); // View mode for products
  const [currentPage, setCurrentPage] = useState(1); // Current pagination page
  const [searchQuery, setSearchQuery] = useState(''); // Search query string
  const [showFilters, setShowFilters] = useState(false); // Mobile filter visibility state

  // Static product data - in a real app, this would come from an API
  const products: Product[] = [
    // ... product data (removed for brevity)
  ];

  // Categories data derived from products
  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'clothing', name: 'Clothing', count: products.filter(p => p.category === 'clothing').length },
    { id: 'footwear', name: 'Footwear', count: products.filter(p => p.category === 'footwear').length },
    { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length },
    { id: 'electronics', name: 'Electronics', count: products.filter(p => p.category === 'electronics').length },
  ];

  // Available color options with hex values for display
  const colors = [
    { name: 'Black', value: 'black', hex: '#000000' },
    // ... other colors (removed for brevity)
  ];

  // Memoized filtered products - recalculates only when dependencies change
  const filteredProducts = useMemo(() => {
    // Filter products based on selected criteria
    let filtered = products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesColors = selectedColors.length === 0 || selectedColors.some(color => product.colors.includes(color));
      const matchesSearch = searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesPrice && matchesColors && matchesSearch;
    });

    // Sort products based on selected sorting method
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price); // Sort by price low to high
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price); // Sort by price high to low
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating); // Sort by rating (highest first)
        break;
      case 'newest':
        // Sort by new status (new items first)
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // Keep original order for 'featured'
        break;
    }

    return filtered;
  }, [selectedCategory, priceRange, selectedColors, searchQuery, sortBy]);

  // Pagination calculations
  const productsPerPage = 9; // Number of products to show per page
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage); // Total number of pages
  const startIndex = (currentPage - 1) * productsPerPage; // Starting index for current page
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage); // Products for current page

  // Toggle color selection in filter
  const handleColorToggle = (colorValue: string) => {
    setSelectedColors(prev => 
      prev.includes(colorValue) 
        ? prev.filter(c => c !== colorValue) // Remove if already selected
        : [...prev, colorValue] // Add if not selected
    );
  };

  // Handle adding product to cart with visual feedback
  const handleAddToCart = (productId: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const originalText = button.textContent;
    
    // Visual feedback for adding to cart
    button.textContent = 'Added!';
    button.style.background = 'var(--success)';
    
    // Reset button after 2 seconds
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 2000);
    
    // Call parent component's add to cart function
    onAddToCart(productId);
  };

  // Render star ratings based on product rating
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        // Fill stars based on rating
        className={i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  // Component rendering
  return (
    <div className="shop-page">
      {/* Header section with title and search */}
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
                  onChange={(e) => setSearchQuery(e.target.value)} // Update search query
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-content">
          {/* Sidebar with filters - conditionally shown on mobile */}
          <aside className={`shop-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="sidebar-header">
              <h3>Filters</h3>
              {/* Mobile filter toggle button */}
              <button 
                className="filter-toggle mobile-only"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={20} />
              </button>
            </div>

            {/* Category filter section */}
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
                      onChange={(e) => setSelectedCategory(e.target.value)} // Update selected category
                    />
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">({category.count})</span> {/* Display product count */}
                  </label>
                ))}
              </div>
            </div>

            {/* Price range filter section */}
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-range">
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} // Update min price
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} // Update max price
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} // Update max price via slider
                  className="price-slider"
                />
              </div>
            </div>

            {/* Color filter section */}
            <div className="filter-section">
              <h4>Colors</h4>
              <div className="color-options">
                {colors.map(color => (
                  <label key={color.value} className="color-option">
                    <input
                      type="checkbox"
                      checked={selectedColors.includes(color.value)}
                      onChange={() => handleColorToggle(color.value)} // Toggle color selection
                    />
                    {/* Visual color swatch */}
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

          {/* Main content area */}
          <main className="shop-main">
            {/* Toolbar with filter toggle, results count, view options, and sort dropdown */}
            <div className="shop-toolbar">
              <div className="toolbar-left">
                {/* Mobile filter toggle */}
                <button 
                  className="filter-toggle desktop-hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter size={20} />
                  Filters
                </button>
                {/* Results count display */}
                <span className="results-count">
                  Showing {startIndex + 1}-{Math.min(startIndex + productsPerPage, filteredProducts.length)} of {filteredProducts.length} products
                </span>
              </div>
              
              <div className="toolbar-right">
                {/* View mode toggle (grid/list) */}
                <div className="view-toggle">
                  <button
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')} // Set to grid view
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')} // Set to list view
                  >
                    <List size={18} />
                  </button>
                </div>
                
                {/* Sort dropdown */}
                <div className="sort-dropdown">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)} // Update sort method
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

            {/* Products container with dynamic class based on view mode */}
            <div className={`products-container ${viewMode}`}>
              {/* Map through current page products */}
              {currentProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {/* Display badges for new or sale items */}
                    {product.isNew && <span className="product-badge new">New</span>}
                    {product.isSale && <span className="product-badge sale">Sale</span>}
                    {/* Product action buttons */}
                    <div className="product-actions">
                      <button className="action-btn">
                        <Heart size={18} /> {/* Wishlist button */}
                      </button>
                      <button 
                        className="action-btn add-to-cart"
                        onClick={(e) => handleAddToCart(product.id, e)} // Add to cart
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Product information */}
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    {/* Product rating display */}
                    <div className="product-rating">
                      <div className="stars">
                        {renderStars(product.rating)} {/* Render star rating */}
                      </div>
                      <span className="rating-text">({product.reviews})</span> {/* Review count */}
                    </div>
                    {/* Available colors display */}
                    <div className="product-colors">
                      {product.colors.slice(0, 4).map(color => (
                        <span
                          key={color}
                          className="color-dot"
                          style={{ backgroundColor: colors.find(c => c.value === color)?.hex }}
                        ></span>
                      ))}
                      {/* Show more indicator if more than 4 colors */}
                      {product.colors.length > 4 && (
                        <span className="color-more">+{product.colors.length - 4}</span>
                      )}
                    </div>
                    {/* Price display */}
                    <div className="product-price">
                      <span className="current-price">${product.price}</span>
                      {/* Show original price if discounted */}
                      {product.originalPrice && (
                        <span className="original-price">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination controls - only show if multiple pages */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1} // Disable if on first page
                  onClick={() => setCurrentPage(currentPage - 1)} // Go to previous page
                >
                  Previous
                </button>
                
                {/* Page number buttons */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? 'active' : ''}`} // Highlight current page
                    onClick={() => setCurrentPage(page)} // Go to specific page
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  className="page-btn"
                  disabled={currentPage === totalPages} // Disable if on last page
                  onClick={() => setCurrentPage(currentPage + 1)} // Go to next page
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