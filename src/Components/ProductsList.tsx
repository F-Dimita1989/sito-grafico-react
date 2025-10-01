import React from 'react';
import { useProducts } from '../contexts/ProductsContext';
import type { FakeStoreProduct } from '../types/FakeStoreProduct';

const ProductCard: React.FC<{ product: FakeStoreProduct }> = ({ product }) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '10px',
      padding: '1rem',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'pointer',
      border: '1px solid #e0e0e0'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    }}
    >
      <div style={{
        width: '100%',
        height: '200px',
        background: '#f5f5f5',
        borderRadius: '8px',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <img 
          src={product.image} 
          alt={product.title}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling!.style.display = 'flex';
          }}
        />
        <div style={{
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#999',
          fontSize: '0.9rem'
        }}>
          Immagine non disponibile
        </div>
      </div>
      
      <h3 style={{
        margin: '0 0 0.5rem 0',
        fontSize: '1rem',
        fontWeight: 'bold',
        color: '#333',
        lineHeight: '1.3',
        height: '2.6rem',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical'
      }}>
        {product.title}
      </h3>
      
      <p style={{
        margin: '0 0 0.5rem 0',
        fontSize: '0.8rem',
        color: '#666',
        height: '2.4rem',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical'
      }}>
        {product.description}
      </p>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.5rem'
      }}>
        <span style={{
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: '#822c0b'
        }}>
          ${product.price.toFixed(2)}
        </span>
        <span style={{
          fontSize: '0.8rem',
          color: '#666',
          background: '#f0f0f0',
          padding: '0.2rem 0.5rem',
          borderRadius: '12px'
        }}>
          {product.category}
        </span>
      </div>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.8rem',
        color: '#666'
      }}>
        <span>⭐ {product.rating.rate}</span>
        <span>({product.rating.count})</span>
      </div>
    </div>
  );
};

const LoadingSpinner: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center'
    }}>
      <div style={{
        width: '50px',
        height: '50px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #822c0b',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '1rem'
      }} />
      <p style={{
        fontSize: '1.1rem',
        color: '#666',
        margin: 0
      }}>
        Caricamento prodotti...
      </p>
    </div>
  );
};

const ErrorMessage: React.FC<{ error: string; onRetry: () => void }> = ({ error, onRetry }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center',
      background: '#ffe6e6',
      borderRadius: '10px',
      margin: '2rem auto',
      maxWidth: '600px'
    }}>
      <h3 style={{
        color: '#d32f2f',
        margin: '0 0 1rem 0',
        fontSize: '1.2rem'
      }}>
        Errore nel caricamento
      </h3>
      <p style={{
        color: '#666',
        margin: '0 0 1.5rem 0',
        fontSize: '1rem'
      }}>
        {error}
      </p>
      <button
        onClick={onRetry}
        style={{
          background: '#822c0b',
          color: 'white',
          border: 'none',
          padding: '0.8rem 2rem',
          borderRadius: '25px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '1rem',
          transition: 'background-color 0.3s ease'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#6b1f08';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#822c0b';
        }}
      >
        Riprova
      </button>
    </div>
  );
};

const ProductsList: React.FC = () => {
  const { products, loading, error, refetch } = useProducts();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={refetch} />;
  }

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem 1rem'
    }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: '2rem',
        color: '#333',
        fontSize: '2rem',
        fontWeight: 'bold'
      }}>
        Prodotti FakeStore
      </h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <div style={{
        textAlign: 'center',
        color: '#666',
        fontSize: '0.9rem'
      }}>
        Mostrando {products.length} prodotti
      </div>
    </div>
  );
};

export default ProductsList;
