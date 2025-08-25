// Import React library
import React from 'react';

// Define TypeScript interface for Product structure
interface Product {
  id: number;
  title: string;
  currentPrice: number;
  oldPrice: number;
  discount: number;
  badge?: string; // Optional badge (e.g., "New", "Bestseller")
  image: string; // URL for product image
}

// Define props interface for FeaturedProducts component
interface FeaturedProductsProps {
  onAddToCart: (productId: number) => void; // Callback function when product is added to cart
}

// Define the FeaturedProducts component
const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  // Array of product data
  const products: Product[] = [
    {
      id: 1,
      title: 'Minimalist Sneaker',
      currentPrice: 89.99,
      oldPrice: 129.99,
      discount: 30,
      badge: 'New', // Optional badge text
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2'
    },
    // ... other products
  ];

  // Handle add to cart button click with visual feedback
  const handleAddToCart = (productId: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const originalText = button.textContent;
    
    // Visual feedback: change button text and color
    button.textContent = 'Added to Cart!';
    button.style.background = 'var(--success)'; // Assuming CSS variable for success color
    
    // Reset button after 2 seconds
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 2000);
    
    // Call parent component's add to cart function
    onAddToCart(productId);
  };

  // Render the component
  return (
    <section className="featured-products">
      <div className="container">
        {/* Section title */}
        <h2 className="section-title">Featured Products</h2>
        
        {/* Products grid */}
        <div className="products-grid">
          {/* Map through products array to render each product */}
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {/* Product image container */}
              <div className="product-img">
                {/* Show badge if exists */}
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
                {/* Product image */}
                <img src={product.image} alt={product.title} />
              </div>
              
              {/* Product information */}
              <div className="product-info">
                {/* Product title */}
                <h3 className="product-title">{product.title}</h3>
                
                {/* Price information */}
                <div className="product-price">
                  <span className="current-price">${product.currentPrice}</span>
                  <span className="old-price">${product.oldPrice}</span>
                  <span className="discount">{product.discount}% off</span>
                </div>
                
                {/* Add to cart button */}
                <button 
                  className="add-to-cart btn"
                  onClick={(e) => handleAddToCart(product.id, e)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Export the component for use in other files
export default FeaturedProducts;