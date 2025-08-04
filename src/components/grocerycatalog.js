import React from "react";
import ProductCard from "./ProductCard";
import './grocerycatelog.css';
const GroceryCatalog = ({ groceryData, onAddToCart }) => {
    return (
        <div className="grocery-catalog">
            <h2 className="catalog-title">Our Grocery Catalog</h2>
            <div className="products-grid">
                {groceryData.map(product => (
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

export default GroceryCatalog;
