// Import React and necessary icons from Lucide React library
import React from 'react';
import { Shirt, Footprints, Gem, Laptop } from 'lucide-react';

// Define the Categories component as a Functional Component
const Categories: React.FC = () => {
  // Array of category objects containing icon, title, and description
  const categories = [
    {
      icon: <Shirt size={48} />, // Shirt icon with size 48px
      title: 'Clothing',
      description: 'Latest fashion trends'
    },
    {
      icon: <Footprints size={48} />, // Footprints icon with size 48px
      title: 'Footwear',
      description: 'Shoes & sneakers'
    },
    {
      icon: <Gem size={48} />, // Gem icon with size 48px
      title: 'Accessories',
      description: 'Watches & jewelry'
    },
    {
      icon: <Laptop size={48} />, // Laptop icon with size 48px
      title: 'Electronics',
      description: 'Gadgets & devices'
    }
  ];

  // Return JSX to render the component
  return (
    // Section element with class for styling
    <section className="categories">
      {/* Container div for consistent layout */}
      <div className="container">
        {/* Section title */}
        <h2 className="section-title">Shop By Category</h2>
        {/* Grid container for category cards */}
        <div className="category-grid">
          {/* Map through categories array to render each category */}
          {categories.map((category, index) => (
            // Individual category card with unique key
            <div key={index} className="category-card">
              {/* Container for category icon/image */}
              <div className="category-img">
                {category.icon} {/* Render the icon */}
              </div>
              {/* Container for category information */}
              <div className="category-info">
                <h3>{category.title}</h3> {/* Category title */}
                <p>{category.description}</p> {/* Category description */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Export the component for use in other files
export default Categories;