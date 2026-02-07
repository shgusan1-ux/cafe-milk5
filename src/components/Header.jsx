import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/layout.css';

const Header = () => {
  const { toggleCart, cartItems } = useCart();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <Link to="/" className="header-logo">
        Cafe AION
      </Link>

      <nav className="header-nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/location">Location</NavLink>
        <NavLink to="/help">Help</NavLink>
      </nav>

      <div className="header-actions">
        <button className="cart-btn" aria-label="Cart" onClick={toggleCart} style={{ position: 'relative' }}>
          🛒
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-8px',
              background: 'red',
              color: 'white',
              fontSize: '10px',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
