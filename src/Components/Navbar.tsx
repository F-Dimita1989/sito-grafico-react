import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Cart from './Cart';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../hooks/useUser';
import { useTheme } from '../hooks/useTheme';

const Navbar: React.FC = () => {
  const [cartIsShown, setCartIsShown] = useState(false);
  const { cartItems, addToCart, removeFromCart, decrementFromCart, totalItems } = useCart();
  const { user, logout } = useUser();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <>
      <nav style={{
        background: '#822c0b',
        padding: '1rem 2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <h1 style={{
              color: 'white',
              margin: 0,
              fontSize: '1.8rem',
              fontWeight: 'bold'
            }}>
              React Meal
            </h1>
          </div>

          {/* Navigation Links */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center'
          }}>
            <NavLink
              to="/"
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
              style={({ isActive }) => ({
                color: 'white',
                textDecoration: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '25px',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: isActive ? '#b2511f' : 'transparent',
                border: '2px solid transparent',
                cursor: 'pointer'
              })}
            >
              Home
            </NavLink>

            <NavLink
              to="/merch"
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
              style={({ isActive }) => ({
                color: 'white',
                textDecoration: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '25px',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: isActive ? '#b2511f' : 'transparent',
                border: '2px solid transparent',
                cursor: 'pointer'
              })}
            >
              Merch
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
              style={({ isActive }) => ({
                color: 'white',
                textDecoration: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '25px',
                fontWeight: 'bold',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: isActive ? '#b2511f' : 'transparent',
                border: '2px solid transparent',
                cursor: 'pointer'
              })}
            >
              Profile
            </NavLink>

            {/* User Authentication */}
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'white', fontWeight: 'bold' }}>
                  Ciao, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'transparent',
                    color: 'white',
                    border: '2px solid white',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={handleLoginClick}
                style={{
                  background: '#b2511f',
                  color: 'white',
                  border: 'none',
                  padding: '0.8rem 1.5rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1rem'
                }}
              >
                Accedi
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              title={`Passa al tema ${theme === 'light' ? 'scuro' : 'chiaro'}`}
            >
              <span className="theme-icon">
                {theme === 'light' ? '🌙' : '☀️'}
              </span>
              {theme === 'light' ? 'Scuro' : 'Chiaro'}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartIsShown(true)}
              style={{
                background: '#b2511f',
                color: 'white',
                border: 'none',
                padding: '0.8rem 1.5rem',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginLeft: '1rem',
                position: 'relative'
              }}
            >
              🛒 Carrello
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: '#ff4444',
                  color: 'white',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Modal */}
      {cartIsShown && (
        <>
          <div 
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0, 0, 0, 0.5)",
              zIndex: 99
            }}
            onClick={() => setCartIsShown(false)}
          />
          <Cart 
            onClose={() => setCartIsShown(false)} 
            cartItems={cartItems}
            onRemove={removeFromCart}
            onDecrement={decrementFromCart}
            onAdd={addToCart}
          />
        </>
      )}
    </>
  );
};

export default Navbar;
