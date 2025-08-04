import React from "react";
import groceryData from "../data/groceryData"; 
import './grocerylist.css'
const GroceryList = ({groceryData,onAddToCart}) => {
    const handleAddToCart = () => {
        onAddToCart(groceryData);
      };
    return(
        <div className="grocerylist">
        <div className="grocerylist-image-container">
          <img 
            src={groceryData.image} 
            alt={groceryData.name}
            className="grocerylist-image"
          />
        </div>
        <div className="grocerylist-info">
          <h3 className="grocerylist-name">{groceryData.name}</h3>
          <p className="grocerylist-description">{groceryData.description}</p>
          <div className="grocerylist-footer">
            <span className="grocerylist-price">${groceryData.price.toFixed(2)}</span>
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
           
    );
}




export default GroceryList;
