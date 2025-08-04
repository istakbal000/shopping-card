import React from 'react';
import './Header.css';

const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🛒 ShopCart</h1>
        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          <span className="cart-text">Cart</span>
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
