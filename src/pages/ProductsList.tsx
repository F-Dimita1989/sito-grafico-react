import React from 'react';
import { useNavigate } from 'react-router-dom';
import useMeals from '../hooks/useMeals';

const ProductsList: React.FC = () => {
  const navigate = useNavigate();
  const { meals, loading, error } = useMeals();

  if (loading) {
    return (
      <div className="loading-container">
        <p>Caricamento prodotti...</p>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Errore nel caricamento</h3>
        <p>{error}</p>
        <button 
          onClick={() => navigate('/')} 
          className="retry-button"
        >
          Torna alla Home
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '2rem auto',
      padding: '2rem'
    }}>
      {/* Header */}
      <div style={{
        background: '#822c0b',
        color: 'white',
        padding: '2rem',
        borderRadius: '15px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Tutti i Prodotti</h1>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.2rem', opacity: 0.9 }}>
          Clicca su un prodotto per vedere i dettagli
        </p>
      </div>

      {/* Lista prodotti */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {meals.map(meal => (
          <div 
            key={meal.id}
            onClick={() => navigate(`/product/${meal.id}`)}
            style={{
              background: 'white',
              borderRadius: '15px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: '2px solid transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
              e.currentTarget.style.borderColor = '#822c0b';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            <h3 style={{ 
              color: '#333', 
              margin: '0 0 1rem 0',
              fontSize: '1.5rem'
            }}>
              {meal.name}
            </h3>
            <p style={{ 
              color: '#666', 
              margin: '0 0 1rem 0',
              lineHeight: '1.5'
            }}>
              {meal.description}
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <span style={{
                color: '#bb531f',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                €{meal.price.toFixed(2)}
              </span>
              <span style={{
                background: '#f8f9fa',
                color: '#666',
                padding: '0.3rem 0.8rem',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}>
                ID: {meal.id}
              </span>
            </div>
            <button style={{
              width: '100%',
              background: '#822c0b',
              color: 'white',
              border: 'none',
              padding: '0.8rem',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Vedi Dettagli →
            </button>
          </div>
        ))}
      </div>

      {/* Pulsante torna alla home */}
      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={() => navigate('/')}
          style={{
            background: '#6c757d',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}
        >
          ← Torna alla Home
        </button>
      </div>
    </div>
  );
};

export default ProductsList;
