import React from 'react';
import ProductCard from './ProductCard';
import './ProductCatalog.css';

const ProductCatalog = ({ products, onAddToCart }) => {
  return (
    <div className="product-catalog">
      <h2 className="catalog-title">Our product</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
