import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFakeStoreProduct from '../hooks/useFakeStoreProduct';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { product, loading, error } = useFakeStoreProduct(id || '');

  if (loading) {
    return (
      <div className="loading-container">
        <p>Caricamento dettagli prodotto...</p>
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

  if (!product) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'white',
        color: 'black',
        borderRadius: '10px',
        margin: '2rem auto',
        maxWidth: '600px'
      }}>
        <h2 style={{ color: '#d32f2f', marginBottom: '1rem' }}>Prodotto non trovato</h2>
        <p style={{ marginBottom: '2rem' }}>Il prodotto con ID "{id}" non esiste.</p>
        <button 
          onClick={() => navigate('/')}
          style={{
            background: '#822c0b',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          Torna alla Home
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '800px',
      margin: '2rem auto',
      padding: '2rem',
      background: 'white',
      borderRadius: '15px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      {/* Header con ID del prodotto */}
      <div style={{
        background: '#822c0b',
        color: 'white',
        padding: '1rem',
        borderRadius: '10px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Dettagli Prodotto</h1>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.2rem', opacity: 0.9 }}>
          ID Prodotto: <strong>{id}</strong>
        </p>
      </div>

      {/* Immagine del prodotto */}
      {product.image && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img 
            src={product.image} 
            alt={product.title}
            style={{
              maxWidth: '100%',
              maxHeight: '400px',
              borderRadius: '15px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}
          />
        </div>
      )}

      {/* Informazioni del prodotto */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#333', marginBottom: '1rem', fontSize: '2rem' }}>
          {product.title}
        </h2>
        <p style={{ 
          color: '#666', 
          fontSize: '1.1rem', 
          lineHeight: '1.6',
          marginBottom: '1.5rem'
        }}>
          {product.description}
        </p>
        
        <div style={{
          background: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px',
          border: '2px solid #e9ecef'
        }}>
          <h3 style={{ color: '#333', margin: '0 0 1rem 0' }}>Informazioni Prodotto</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <strong style={{ color: '#666' }}>ID:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#333' }}>{product.id}</span>
            </div>
            <div>
              <strong style={{ color: '#666' }}>Prezzo:</strong>
              <span style={{ 
                marginLeft: '0.5rem', 
                color: '#bb531f', 
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}>
                €{product.price.toFixed(2)}
              </span>
            </div>
            <div>
              <strong style={{ color: '#666' }}>Categoria:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#333', textTransform: 'capitalize' }}>
                {product.category}
              </span>
            </div>
            <div>
              <strong style={{ color: '#666' }}>Valutazione:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#333' }}>
                ⭐ {product.rating.rate} ({product.rating.count} recensioni)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pulsanti di azione */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={() => navigate('/')}
          style={{
            background: '#6c757d',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          ← Torna alla Home
        </button>
        <button 
          onClick={() => navigate('/products')}
          style={{
            background: '#17a2b8',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          Vedi tutti i prodotti
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
