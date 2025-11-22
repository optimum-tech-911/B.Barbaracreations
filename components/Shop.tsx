import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Filter } from 'lucide-react';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Resin', 'Gold Leaf', 'Flowers', 'Feathers'];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-brand-dark mb-4">Notre Boutique</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explorez nos créations artisanales. Chaque bijou est unique, fabriqué avec soin dans notre atelier.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 
              ${selectedCategory === cat 
                ? 'bg-brand-gold text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-gold hover:text-brand-gold'}`}
          >
            {cat === 'All' ? 'Tous' : cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group relative bg-white p-4 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-sm bg-gray-200 relative">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover object-center group-hover:opacity-90 transition-opacity duration-300"
              />
              {product.isNew && (
                <span className="absolute top-2 right-2 bg-brand-dark text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">
                  Nouveau
                </span>
              )}
            </div>
            <div className="mt-4 flex justify-between">
              <div>
                <h3 className="text-lg font-serif text-gray-900">
                  <a href="#">
                    <span aria-hidden="true" className="absolute inset-0" />
                    {product.title}
                  </a>
                </h3>
                <p className="mt-1 text-sm text-gray-500">{product.category}</p>
              </div>
              <p className="text-lg font-medium text-brand-gold">{product.price} €</p>
            </div>
            <p className="mt-2 text-sm text-gray-500 line-clamp-2">{product.description}</p>
            <button className="mt-4 w-full bg-brand-rose text-brand-dark py-2 px-4 text-sm font-bold uppercase tracking-wide hover:bg-brand-accent hover:text-white transition-colors">
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;