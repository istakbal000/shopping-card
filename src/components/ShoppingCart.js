import React from 'react';
import CartItem from './CartItem';
import './ShoppingCart.css';

const ShoppingCart = ({ items, onRemoveFromCart, onUpdateQuantity, totalPrice, onBackToCatalog }) => {
  if (items.length === 0) {
    return (
      <div className="shopping-cart">
        <div className="cart-header">
          <h2>Your Shopping Cart</h2>
          <button className="back-btn" onClick={onBackToCatalog}>
            ← Back to Products
          </button>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="continue-shopping-btn" onClick={onBackToCatalog}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <button className="back-btn" onClick={onBackToCatalog}>
          ← Back to Products
        </button>
      </div>
      <div className="cart-items">
        {items.map(item => (
          <CartItem
            key={item.id}
            item={item}
            onRemove={onRemoveFromCart}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </div>
      <div className="cart-summary">
        <div className="total-section">
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
