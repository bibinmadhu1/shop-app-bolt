import React from 'react';

interface Product {
  id: number;
  title: string;
  currentPrice: number;
  oldPrice: number;
  discount: number;
  badge?: string;
  image: string;
}

interface FeaturedProductsProps {
  onAddToCart: (productId: number) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  const products: Product[] = [
    {
      id: 1,
      title: 'Minimalist Sneaker',
      currentPrice: 89.99,
      oldPrice: 129.99,
      discount: 30,
      badge: 'New',
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2'
    },
    {
      id: 2,
      title: 'Designer Handbag',
      currentPrice: 159.99,
      oldPrice: 199.99,
      discount: 20,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2'
    },
    {
      id: 3,
      title: 'Smart Watch',
      currentPrice: 199.99,
      oldPrice: 249.99,
      discount: 20,
      badge: 'Bestseller',
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2'
    },
    {
      id: 4,
      title: 'Wireless Headphones',
      currentPrice: 129.99,
      oldPrice: 159.99,
      discount: 18,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2'
    }
  ];

  const handleAddToCart = (productId: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const originalText = button.textContent;
    
    button.textContent = 'Added to Cart!';
    button.style.background = 'var(--success)';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 2000);
    
    onAddToCart(productId);
  };

  return (
    <section className="featured-products">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img">
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
                <img src={product.image} alt={product.title} />
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <div className="product-price">
                  <span className="current-price">${product.currentPrice}</span>
                  <span className="old-price">${product.oldPrice}</span>
                  <span className="discount">{product.discount}% off</span>
                </div>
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

export default FeaturedProducts;