import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import mealsImage from "../assets/meals.jpg";

interface HeaderProps {
  onShowCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowCart }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <header style={{ 
        background: "#822c0b", 
        color: "white", 
        padding: "1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <h1 
            style={{ margin: 0, cursor: "pointer" }}
            onClick={() => navigate('/')}
          >
            React Meal
          </h1>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <button 
              onClick={() => navigate('/')}
              style={{
                background: location.pathname === '/' ? '#b2511f' : 'transparent',
                color: 'white',
                border: '1px solid white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                cursor: 'pointer'
              }}
            >
              Home
            </button>
            <button 
              onClick={() => navigate('/products')}
              style={{
                background: location.pathname === '/products' ? '#b2511f' : 'transparent',
                color: 'white',
                border: '1px solid white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                cursor: 'pointer'
              }}
            >
              Prodotti
            </button>
          </nav>
        </div>
        <button onClick={onShowCart} style={{ 
          background: "#b2511f",
          color: "white",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          <span>🛒 Your Cart</span>
          <span style={{
            background: "#822c0b",
            borderRadius: "1rem",
            padding: "0.25rem 0.8rem"
          }}>{/* Numero elementi carrello opzionale da aggiungere qui */}</span>
        </button>
      </header>
      <div>
        <img
          src={mealsImage}
          alt="meals"
          style={{ width: "100%", maxHeight: "260px", objectFit: "cover" }}
        />
      </div>
    </>
  );
};

export default Header;
