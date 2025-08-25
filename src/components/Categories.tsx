import React from 'react';
import { Shirt, Footprints, Gem, Laptop } from 'lucide-react';

const Categories: React.FC = () => {
  const categories = [
    {
      icon: <Shirt size={48} />,
      title: 'Clothing',
      description: 'Latest fashion trends'
    },
    {
      icon: <Footprints size={48} />,
      title: 'Footwear',
      description: 'Shoes & sneakers'
    },
    {
      icon: <Gem size={48} />,
      title: 'Accessories',
      description: 'Watches & jewelry'
    },
    {
      icon: <Laptop size={48} />,
      title: 'Electronics',
      description: 'Gadgets & devices'
    }
  ];

  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Shop By Category</h2>
        <div className="category-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-img">
                {category.icon}
              </div>
              <div className="category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;