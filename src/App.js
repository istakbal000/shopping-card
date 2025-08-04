import React, { useState } from 'react';
import './App.css';
import ProductCatalog from './components/ProductCatalog';
import GroceryCatalog from './components/grocerycatalog';
import ShoppingCart from './components/ShoppingCart';
import Header from './components/Header';
import { groceryData } from './data/groceryData';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [currentView, setCurrentView] = useState('products'); // 'products' or 'grocery'

  // Sample product data
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      description: 'High-quality wireless headphones with noise cancellation'
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 699.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
      description: 'Latest smartphone with advanced features'
    },
    {
      id: 3,
      name: 'Laptop',
      price: 1299.99,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop',
      description: 'Powerful laptop for work and gaming'
    },
    {
      id: 4,
      name: 'Coffee Maker',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop',
      description: 'Automatic coffee maker with programmable features'
    },
    {
      id: 5,
      name: 'Running Shoes',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
      description: 'Comfortable running shoes for all terrains'
    },
    {
      id: 6,
      name: 'Backpack',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
      description: 'Durable backpack perfect for travel and work'
    }
  ];

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="App">
      <Header 
        cartItemCount={getTotalItems()}
        onCartClick={() => setShowCart(!showCart)}
      />
      
      {/* Navigation buttons */}
      {!showCart && (
        <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8f9fa' }}>
          <button 
            onClick={() => setCurrentView('products')}
            style={{
              margin: '0 0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: currentView === 'products' ? '#007bff' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Products
          </button>
          <button 
            onClick={() => setCurrentView('grocery')}
            style={{
              margin: '0 0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: currentView === 'grocery' ? '#007bff' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Grocery
          </button>
        </div>
      )}

      <main className="main-content">
        {!showCart ? (
          currentView === 'products' ? (
            <ProductCatalog 
              products={products}
              onAddToCart={addToCart}
            />
          ) : (
            <GroceryCatalog 
              groceryData={groceryData}
              onAddToCart={addToCart}
            />
          )
        ) : (
          <ShoppingCart 
            items={cartItems}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
            totalPrice={getTotalPrice()}
            onBackToCatalog={() => setShowCart(false)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
