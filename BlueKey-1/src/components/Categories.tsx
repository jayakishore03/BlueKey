import React from 'react';
import { useProductContext } from '../context/ProductContext';
import CategoryCard from './CategoryCard';
import { MotionReveal, MotionStagger } from '../lib/motion';

const defaultCategories = [
  {
    id: '1',
    name: 'Living Room',
    description: 'Create a welcoming space for relaxation and entertainment with modern furniture and cozy lighting.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '200-400 sq ft'
  },
  {
    id: '2',
    name: 'Kitchen',
    description: 'Design a functional and stylish culinary space with premium appliances and smart storage solutions.',
    image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '100-250 sq ft'
  },
  {
    id: '3',
    name: 'Bedroom',
    description: 'Transform your bedroom into a peaceful sanctuary with comfortable furnishings and calming colors.',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '120-300 sq ft'
  },
  {
    id: '4',
    name: 'Bathroom',
    description: 'Create a luxurious spa-like experience with elegant fixtures and premium finishes.',
    image: 'https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '40-120 sq ft'
  },
  {
    id: '5',
    name: 'Dining Room',
    description: 'Design an inviting dining space perfect for family gatherings and entertaining guests.',
    image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '120-200 sq ft'
  },
  {
    id: '6',
    name: 'Home Office',
    description: 'Create a productive workspace with ergonomic furniture and inspiring design elements.',
    image: 'https://stauntonandhenry.com/cdn/shop/articles/collov-home-design-UUsQk_9bdR8-unsplash_4000x.jpg?v=1741303895',
    video: '',
    estimatedSize: '80-150 sq ft'
  },
  {
    id: '7',
    name: 'Kids Room',
    description: 'Design a fun and functional space that grows with your child, combining play and study areas.',
    image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '100-200 sq ft'
  },
  {
    id: '8',
    name: 'Master Suite',
    description: 'Create the ultimate luxury retreat with premium materials and sophisticated design elements.',
    image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '300-600 sq ft'
  },
  {
    id: '9',
    name: 'Outdoor/Patio',
    description: 'Extend your living space outdoors with weather-resistant furniture and ambient lighting.',
    image: 'https://m.media-amazon.com/images/I/811rgJ30fvL._UF1000,1000_QL80_.jpg',
    video: '',
    estimatedSize: '100-500 sq ft'
  },
  {
    id: '10',
    name: 'Basement/Recreation',
    description: 'Transform your basement into an entertainment hub with comfortable seating and modern amenities.',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '200-800 sq ft'
  },
  {
    id: '11',
    name: 'Entryway/Foyer',
    description: 'Make a stunning first impression with elegant entryway design and functional storage solutions.',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '30-100 sq ft'
  },
  {
    id: '12',
    name: 'Guest Room',
    description: 'Create a welcoming space for visitors with comfortable accommodations and thoughtful amenities.',
    image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600',
    video: '',
    estimatedSize: '100-250 sq ft'
  }
];

const Categories: React.FC = () => {
  const { products } = useProductContext();
  
  // Always use default categories for main display
  const categories = defaultCategories;
  
  // Get product count for each category
  const getProductCountByCategory = (categoryName: string) => {
    return products.filter(product => product.category === categoryName).length;
  };

  return (
    <section id="categories" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <MotionReveal effect="fade-down">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Interior Design Categories
            </h2>
          </MotionReveal>
          <MotionReveal effect="fade-up" delayMs={80}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive range of interior design services tailored to transform 
              every space in your home into a masterpiece of comfort and style.
            </p>
          </MotionReveal>
        </div>
        
        <MotionStagger effect="fade-up" intervalMs={80} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const productCount = getProductCountByCategory(category.name);
            return (
              <CategoryCard 
                key={category.id} 
                category={{...category, productCount}} 
              />
            );
          })}
        </MotionStagger>
      </div>
    </section>
  );
};

export default Categories;